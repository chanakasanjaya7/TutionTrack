<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class Generators extends BaseConfig
{
    /**
     * @var array<string, string>
     */
    public array $views = [
        'make:command'      => 'CodeIgniter\CLI\Generator\Views\command.tpl.php',
        'make:controller'   => 'CodeIgniter\CLI\Generator\Views\controller.tpl.php',
        'make:entity'       => 'CodeIgniter\CLI\Generator\Views\entity.tpl.php',
        'make:filter'       => 'CodeIgniter\CLI\Generator\Views\filter.tpl.php',
        'make:migration'    => 'CodeIgniter\CLI\Generator\Views\migration.tpl.php',
        'make:model'        => 'CodeIgniter\CLI\Generator\Views\model.tpl.php',
        'make:seeder'       => 'CodeIgniter\CLI\Generator\Views\seeder.tpl.php',
        'make:validation'   => 'CodeIgniter\CLI\Generator\Views\validation.tpl.php',
        'make:cell'         => 'CodeIgniter\CLI\Generator\Views\cell.tpl.php',
        'make:cell_view'    => 'CodeIgniter\CLI\Generator\Views\cell_view.tpl.php',
        'session:migration' => 'CodeIgniter\CLI\Generator\Views\migration.tpl.php',
    ];
}
