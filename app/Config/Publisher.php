<?php

namespace Config;

use CodeIgniter\Config\Publisher as BasePublisher;

class Publisher extends BasePublisher
{
    /**
     * Allowed publish paths and extensions for TuitionTrack.
     *
     * @var array<string, string>
     */
    public array $restrictions = [
        ROOTPATH => '*',
        FCPATH   => '#\.(s?css|c?js|map|html?|xml|json|webmanifest|ttf|eot|woff2?|gif|jpe?g|tiff?|png|webp|bmp|ico|svg)$#i',
    ];
}
