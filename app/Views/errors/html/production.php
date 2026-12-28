<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <title>System Error</title>
    <style>
        <?= preg_replace('#[\r\n\t ]+#', ' ', (string) @file_get_contents(__DIR__ . DIRECTORY_SEPARATOR . 'debug.css')) ?>
    </style>
</head>
<body>
    <div class="container text-center">
        <h1 class="headline">Whoops!</h1>
        <p class="lead">We seem to have hit a snag. Please try again later.</p>
    </div>
</body>
</html>
