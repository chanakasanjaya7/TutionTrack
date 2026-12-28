<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class Kint extends BaseConfig
{
    /**
     * @var array<int, string>|null
     */
    public $plugins;

    public int $maxDepth = 6;

    public bool $displayCalledFrom = true;

    public bool $expanded = false;

    public string $richTheme = 'aante-light.css';

    public bool $richFolder = false;

    public int $richSort = 2;

    /**
     * @var array<string, string>|null
     */
    public $richObjectPlugins;

    /**
     * @var array<string, string>|null
     */
    public $richTabPlugins;

    public bool $cliColors = true;

    public bool $cliForceUTF8 = false;

    public bool $cliDetectWidth = true;

    public int $cliMinWidth = 40;
}
