<?php

/**
 * Application-wide helper functions for CodeIgniter 4.
 */

if (! function_exists('generate_prefixed_id')) {
    function generate_prefixed_id(string $prefix, int $sequence = 0): string
    {
        if ($sequence > 0) {
            return $prefix . str_pad((string) $sequence, 3, '0', STR_PAD_LEFT);
        }
        return $prefix . time() . random_int(10, 99);
    }
}
