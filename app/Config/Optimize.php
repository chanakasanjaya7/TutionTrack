<?php

namespace Config;

/**
 * CodeIgniter 4.5 Optimization Configuration.
 *
 * NOTE: This class intentionally does NOT extend BaseConfig so values are
 * evaluated statically before Config caching runs.
 */
class Optimize
{
    public bool $configCacheEnabled = false;

    public bool $locatorCacheEnabled = false;
}
