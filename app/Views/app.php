<?php
$manifestPaths = [
    FCPATH . 'build/.vite/manifest.json',
    FCPATH . 'build/manifest.json',
];

$entryCss = [];
$entryJs  = null;

foreach ($manifestPaths as $manifestPath) {
    if (is_file($manifestPath)) {
        $manifest = json_decode((string) file_get_contents($manifestPath), true);
        if (is_array($manifest) && isset($manifest['index.html'])) {
            $entry = $manifest['index.html'];
            if (! empty($entry['file'])) {
                $entryJs = base_url('build/' . ltrim($entry['file'], '/'));
            }
            if (! empty($entry['css']) && is_array($entry['css'])) {
                foreach ($entry['css'] as $cssFile) {
                    $entryCss[] = base_url('build/' . ltrim($cssFile, '/'));
                }
            }
        }
        break;
    }
}
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TuitionTrack - Sudarshi Institute</title>
    <meta name="description" content="Comprehensive Tuition Class Management System with separate secure Admin Portal, Student/Parent Dashboard, Teacher Portal, Attendance tracking, and Fee management." />
    <meta property="og:title" content="TuitionTrack - Sudarshi Institute" />
    <meta property="og:description" content="Comprehensive Tuition Class Management System for Sudarshi Institute." />
    <meta property="og:type" content="website" />
    <meta name="csrf-token" content="<?= esc(csrf_hash()) ?>" />
    <script>
      window.__TUITIONTRACK_CONFIG__ = {
        baseUrl: <?= json_encode(rtrim(base_url(), '/')) ?>,
        csrfHeader: <?= json_encode(csrf_header()) ?>,
        csrfToken: <?= json_encode(csrf_hash()) ?>
      };
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
    <?php foreach ($entryCss as $cssHref): ?>
      <link rel="stylesheet" href="<?= esc($cssHref) ?>" />
    <?php endforeach; ?>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased font-sans selection:bg-sky-500 selection:text-white">
    <div id="root"></div>
    <?php if ($entryJs): ?>
      <script type="module" src="<?= esc($entryJs) ?>"></script>
    <?php else: ?>
      <div class="max-w-xl mx-auto mt-16 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-700">
        <h1 class="text-lg font-bold text-slate-900 mb-2">Frontend Build Missing</h1>
        <p class="text-sm">Run <code class="px-1.5 py-0.5 bg-slate-100 rounded">npm install &amp;&amp; npm run build</code> to generate the compiled assets in <code class="px-1.5 py-0.5 bg-slate-100 rounded">public/build/</code>.</p>
      </div>
    <?php endif; ?>
  </body>
</html>
