<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

class Exceptions extends BaseConfig
{
    public bool $log = true;
    public array $ignoreCodes = [404];
    public string $errorViewPath = APPPATH . 'Views/errors';
    public array $sensitiveDataInTrace = [
        'password',
        'password_hash',
        'currentPassword',
        'newPassword',
        'csrf_test_name',
        'database.default.password',
        'encryption.key',
    ];
    public bool $logDeprecations = true;
    public string $deprecationLogLevel = 'warning';

    public function handler(int $statusCode, \Throwable $exception): \CodeIgniter\Debug\ExceptionHandlerInterface
    {
        return new \CodeIgniter\Debug\ExceptionHandler($this);
    }
}
