<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Config\Services;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $session = Services::session();
        if (! $session->get('is_logged_in') || ! $session->get('user_role')) {
            return Services::response()
                ->setStatusCode(401)
                ->setJSON([
                    'status'  => 'error',
                    'message' => 'Authentication required. Please sign in.',
                ]);
        }

        if ($session->get('user_role') === 'admin' && $session->get('must_change_password')) {
            $path = trim($request->getUri()->getPath(), '/');
            if (
                ! str_ends_with($path, 'api/auth/change-password') &&
                ! str_ends_with($path, 'api/auth/logout') &&
                ! str_ends_with($path, 'api/auth/me')
            ) {
                return Services::response()
                    ->setStatusCode(428)
                    ->setJSON([
                        'status'    => 'error',
                        'code'      => 'PASSWORD_CHANGE_REQUIRED',
                        'message'   => 'Temporary administrator password must be updated before accessing admin functions.',
                        'csrfToken' => csrf_hash(),
                    ]);
            }
        }

        return null;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        return null;
    }
}
