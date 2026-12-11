declare global {
  interface Window {
    __TUITIONTRACK_CONFIG__?: {
      baseUrl?: string;
      csrfHeader?: string;
      csrfToken?: string;
    };
  }
}

const getConfig = () => {
  if (typeof window !== 'undefined' && window.__TUITIONTRACK_CONFIG__) {
    return window.__TUITIONTRACK_CONFIG__;
  }
  return {};
};

let currentCsrfToken: string =
  getConfig().csrfToken ||
  (typeof document !== 'undefined'
    ? document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
    : '');

export const getCsrfHeaderName = (): string => getConfig().csrfHeader || 'X-CSRF-TOKEN';

export const getApiUrl = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = getConfig().baseUrl ? getConfig().baseUrl!.replace(/\/$/, '') : '';
  return `${baseUrl}${cleanPath}`;
};

export interface ApiResponse<T = any> {
  status: 'ok' | 'error';
  message?: string;
  csrfToken?: string;
  [key: string]: any;
}

async function ensureCsrfToken(): Promise<void> {
  if (currentCsrfToken) return;
  try {
    const res = await fetch(getApiUrl('/api/csrf'), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      },
      credentials: 'include'
    });
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const payload = (await res.json()) as ApiResponse;
      if (payload.csrfToken) {
        currentCsrfToken = payload.csrfToken;
      }
    }
  } catch {
    // Let subsequent request surface connectivity error cleanly
  }
}

export async function apiRequest<T = any>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: any;
    isFormData?: boolean;
  } = {}
): Promise<ApiResponse<T>> {
  const method = options.method || 'GET';

  if (method !== 'GET' && !currentCsrfToken) {
    await ensureCsrfToken();
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  };

  if (currentCsrfToken && method !== 'GET') {
    headers[getCsrfHeaderName()] = currentCsrfToken;
  }

  let fetchBody: BodyInit | undefined;
  if (options.body !== undefined) {
    if (options.isFormData && options.body instanceof FormData) {
      fetchBody = options.body;
    } else {
      headers['Content-Type'] = 'application/json';
      fetchBody = JSON.stringify(options.body);
    }
  }

  const response = await fetch(getApiUrl(path), {
    method,
    headers,
    body: fetchBody,
    credentials: 'include'
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('NON_JSON_RESPONSE');
  }

  const data = (await response.json()) as ApiResponse<T>;
  if (data.csrfToken) {
    currentCsrfToken = data.csrfToken;
  }

  if (!response.ok || data.status === 'error') {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}
