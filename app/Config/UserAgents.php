<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class UserAgents extends BaseConfig
{
    public array $platforms = [
        'windows nt 10.0' => 'Windows 10/11',
        'windows nt 6.3'  => 'Windows 8.1',
        'windows nt 6.2'  => 'Windows 8',
        'windows nt 6.1'  => 'Windows 7',
        'macintosh'       => 'Mac OS X',
        'android'         => 'Android',
        'linux'           => 'Linux',
        'iphone'          => 'iOS',
        'ipad'            => 'iOS',
    ];

    public array $browsers = [
        'Edg'     => 'Edge',
        'OPR'     => 'Opera',
        'Chrome'  => 'Chrome',
        'Firefox' => 'Firefox',
        'Safari'  => 'Safari',
    ];

    public array $mobiles = [
        'iphone'  => 'Apple iPhone',
        'ipad'    => 'iPad',
        'android' => 'Android',
        'mobile'  => 'Generic Mobile',
    ];

    public array $robots = [
        'googlebot' => 'Googlebot',
        'bingbot'   => 'Bingbot',
    ];
}
