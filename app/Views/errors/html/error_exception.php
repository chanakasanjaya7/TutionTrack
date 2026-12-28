<?php

use CodeIgniter\CodeIgniter;
use Config\Services;

$errorId = uniqid('error', true);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <title><?= esc($title ?? 'Error') ?></title>
    <style>
        <?= preg_replace('#[\r\n\t ]+#', ' ', (string) @file_get_contents(__DIR__ . DIRECTORY_SEPARATOR . 'debug.css')) ?>
    </style>
    <script>
        <?= (string) @file_get_contents(__DIR__ . DIRECTORY_SEPARATOR . 'debug.js') ?>
    </script>
</head>
<body onload="init()">
    <header>
        <div class="environment">
            <span><?= esc(date('H:i:s')) ?></span>
            <span>PHP <?= esc(PHP_VERSION) ?> &mdash; CodeIgniter <?= esc(CodeIgniter::CI_VERSION) ?> &mdash; <?= esc(defined('ENVIRONMENT') ? ENVIRONMENT : 'production') ?></span>
        </div>
        <div class="container">
            <h1>
                <?= esc($title ?? get_class($exception)) ?>
                <?= esc($exception->getCode() ? ' #' . $exception->getCode() : '') ?>
            </h1>
            <p>
                <?= nl2br(esc($exception->getMessage())) ?>
                <a href="https://www.duckduckgo.com/?q=<?= urlencode(($title ?? get_class($exception)) . ' ' . $exception->getMessage()) ?>" rel="noreferrer" target="_blank">search &rarr;</a>
            </p>
        </div>
    </header>

    <div class="container">
        <?php if (is_file($file)) : ?>
            <div class="source">
                <?= static::highlightFile($file, $line, 15); ?>
            </div>
            <p><small><?= esc(clean_path($file)) ?> at line <strong><?= esc((string) $line) ?></strong></small></p>
        <?php endif; ?>

        <ul class="tabs" id="tabs">
            <li><a href="#backtrace">Backtrace</a></li>
            <li><a href="#server">Server</a></li>
            <li><a href="#request">Request</a></li>
            <li><a href="#response">Response</a></li>
            <li><a href="#files">Files</a></li>
            <li><a href="#memory">Memory</a></li>
        </ul>

        <div class="tab-content">
            <div class="content" id="backtrace">
                <ol class="trace">
                    <?php foreach ($trace as $index => $row) : ?>
                        <li>
                            <p>
                                <?php if (isset($row['file']) && is_file($row['file'])) : ?>
                                    <?= esc(clean_path($row['file']) . ' : ' . ($row['line'] ?? '?')) ?>
                                <?php else : ?>
                                    {PHP internal code}
                                <?php endif; ?>

                                <?php if (isset($row['class'])) : ?>
                                    &nbsp;&mdash;&nbsp;<?= esc($row['class'] . ($row['type'] ?? '') . ($row['function'] ?? '')) ?>()
                                <?php elseif (isset($row['function'])) : ?>
                                    &nbsp;&mdash;&nbsp;<?= esc($row['function']) ?>()
                                <?php endif; ?>
                            </p>
                        </li>
                    <?php endforeach; ?>
                </ol>
            </div>

            <div class="content" id="server">
                <?php foreach (['_SERVER', '_SESSION'] as $var) : ?>
                    <?php if (empty($GLOBALS[$var]) || ! is_array($GLOBALS[$var])) continue; ?>
                    <h3>$<?= esc($var) ?></h3>
                    <table>
                        <thead>
                            <tr><th>Key</th><th>Value</th></tr>
                        </thead>
                        <tbody>
                            <?php foreach ($GLOBALS[$var] as $key => $value) : ?>
                                <tr>
                                    <td><?= esc((string) $key) ?></td>
                                    <td>
                                        <?php if (is_string($value)) : ?>
                                            <?= esc($value) ?>
                                        <?php else : ?>
                                            <pre><?= esc(print_r($value, true)) ?></pre>
                                        <?php endif; ?>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                <?php endforeach; ?>
            </div>

            <div class="content" id="request">
                <?php $request = Services::request(); ?>
                <table>
                    <tbody>
                        <tr><th>Path</th><td><?= esc((string) $request->getUri()) ?></td></tr>
                        <tr><th>HTTP Method</th><td><?= esc(strtoupper($request->getMethod())) ?></td></tr>
                        <tr><th>IP Address</th><td><?= esc($request->getIPAddress()) ?></td></tr>
                        <tr><th>Is AJAX</th><td><?= $request->isAJAX() ? 'yes' : 'no' ?></td></tr>
                        <tr><th>Is CLI</th><td><?= $request->isCLI() ? 'yes' : 'no' ?></td></tr>
                    </tbody>
                </table>
            </div>

            <div class="content" id="response">
                <?php $response = Services::response(); ?>
                <table>
                    <thead>
                        <tr><th>Header</th><th>Value</th></tr>
                    </thead>
                    <tbody>
                        <?php foreach ($response->headers() as $header) : ?>
                            <tr>
                                <td><?= esc($header->getName()) ?></td>
                                <td><?= esc($header->getValueLine()) ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>

            <div class="content" id="files">
                <?php $files = get_included_files(); ?>
                <ol>
                    <?php foreach ($files as $includedFile) : ?>
                        <li><?= esc(clean_path($includedFile)) ?></li>
                    <?php endforeach ?>
                </ol>
            </div>

            <div class="content" id="memory">
                <table>
                    <tbody>
                        <tr><th>Memory Usage</th><td><?= esc(static::describeMemory(memory_get_usage(true))) ?></td></tr>
                        <tr><th>Peak Memory</th><td><?= esc(static::describeMemory(memory_get_peak_usage(true))) ?></td></tr>
                        <tr><th>Memory Limit</th><td><?= esc((string) ini_get('memory_limit')) ?></td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>
