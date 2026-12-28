<?php

use CodeIgniter\CLI\CLI;

CLI::newLine();
CLI::error('[' . ($title ?? get_class($exception)) . ']');
CLI::write($message ?? $exception->getMessage());
CLI::newLine();
CLI::write('at ' . CLI::color(clean_path($file ?? $exception->getFile()) . ':' . ($line ?? $exception->getLine()), 'green'));
CLI::newLine();

if (defined('SHOW_DEBUG_BACKTRACE') && SHOW_DEBUG_BACKTRACE) {
    $padFile = 6;
    $padClass = 6;

    CLI::write('Backtrace:', 'yellow');

    foreach (($trace ?? []) as $index => $error) {
        if (! is_array($error)) {
            continue;
        }

        $location = isset($error['file'])
            ? clean_path($error['file']) . ' : ' . ($error['line'] ?? '?')
            : '{PHP internal code}';

        $callable = isset($error['class'])
            ? $error['class'] . ($error['type'] ?? '') . ($error['function'] ?? '') . '()'
            : (isset($error['function']) ? $error['function'] . '()' : '');

        CLI::write(sprintf('  %2d  %-60s  %s', (int) $index + 1, $location, $callable));
    }

    CLI::newLine();
}
