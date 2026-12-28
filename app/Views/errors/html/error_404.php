<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 - Page Not Found</title>
    <style>
        body {
            height: 100%;
            background: #f8fafc;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #475569;
            margin: 0;
            padding: 0;
        }
        .wrap {
            max-width: 720px;
            margin: 5rem auto;
            padding: 2.5rem;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 0.75rem;
            text-align: center;
            box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
        }
        h1 {
            font-weight: 700;
            font-size: 3rem;
            color: #0f172a;
            margin: 0 0 0.5rem;
        }
        p {
            font-size: 1rem;
            line-height: 1.6;
            margin: 0.75rem 0 0;
        }
        a {
            color: #2563eb;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="wrap">
        <h1>404</h1>
        <p>
            <?php if (defined('ENVIRONMENT') && ENVIRONMENT !== 'production') : ?>
                <?= nl2br(esc($message ?? 'Cannot find the requested page.')) ?>
            <?php else : ?>
                Sorry, the page you are looking for could not be found.
            <?php endif ?>
        </p>
    </div>
</body>
</html>
