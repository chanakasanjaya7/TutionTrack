<?php

namespace App\Commands;

use App\Models\AdminModel;
use CodeIgniter\CLI\BaseCommand;
use CodeIgniter\CLI\CLI;

class SetupAdmin extends BaseCommand
{
    protected $group       = 'App';
    protected $name        = 'app:setup-admin';
    protected $description = 'Create or update an administrator account securely without seeded default passwords.';
    protected $usage       = 'app:setup-admin [--username admin] [--name "Institute Administrator"] [--email admin@example.com]';
    protected $options     = [
        '--username' => 'Administrator login username (3-80 characters)',
        '--name'     => 'Administrator full name',
        '--email'    => 'Administrator email address (optional)',
        '--password' => 'Administrator password (min 8 chars, avoid passing secrets on shared shells)',
    ];

    public function run(array $params)
    {
        $username = trim((string) ($params['username'] ?? CLI::getOption('username') ?? ''));
        if ($username === '') {
            $username = trim((string) CLI::prompt('Admin username', 'admin'));
        }

        if (! preg_match('/^[A-Za-z0-9._-]{3,80}$/', $username)) {
            CLI::error('Username must be 3-80 characters (letters, numbers, dot, underscore, hyphen).');
            return;
        }

        $fullName = trim((string) ($params['name'] ?? CLI::getOption('name') ?? ''));
        if ($fullName === '') {
            $fullName = trim((string) CLI::prompt('Full name', 'Institute Administrator'));
        }
        if (mb_strlen($fullName) < 2) {
            CLI::error('Full name must be at least 2 characters.');
            return;
        }

        $email = trim((string) ($params['email'] ?? CLI::getOption('email') ?? ''));
        if ($email === '') {
            $email = trim((string) CLI::prompt('Email (optional)', ''));
        }
        if ($email !== '' && ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            CLI::error('Please provide a valid email address.');
            return;
        }

        $password = (string) ($params['password'] ?? CLI::getOption('password') ?? '');
        if ($password === '') {
            $password = $this->promptHiddenPassword('Admin password (min 8 chars, letters + numbers): ');
            $confirm  = $this->promptHiddenPassword('Confirm password: ');
            if ($password !== $confirm) {
                CLI::error('Passwords do not match.');
                return;
            }
        }

        if (strlen($password) < 8 || ! preg_match('/[A-Za-z]/', $password) || ! preg_match('/\d/', $password)) {
            CLI::error('Password must be at least 8 characters and include at least one letter and one number.');
            return;
        }

        $adminModel = new AdminModel();
        $db         = \Config\Database::connect();
        $now        = date('Y-m-d H:i:s');
        $hasFlag    = $db->fieldExists('must_change_password', 'admins');

        $db->transException(true)->transStart();

        $existing = $adminModel->where('username', $username)->first();
        $data     = [
            'username'      => $username,
            'full_name'     => $fullName,
            'email'         => $email !== '' ? $email : null,
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'updated_at'    => $now,
        ];
        if ($hasFlag) {
            $data['must_change_password'] = 0;
        }

        if ($existing) {
            $adminModel->update($existing['id'], $data);
            $action = 'updated';
        } else {
            $data['created_at'] = $now;
            $adminModel->insert($data);
            $action = 'created';
        }

        $db->transComplete();

        CLI::write("Administrator account '{$username}' successfully {$action}.", 'green');
    }

    private function promptHiddenPassword(string $prompt): string
    {
        if (DIRECTORY_SEPARATOR !== '\\' && function_exists('shell_exec')) {
            CLI::print($prompt);
            @shell_exec('stty -echo');
            $input = fgets(STDIN);
            @shell_exec('stty echo');
            CLI::newLine();
            return rtrim((string) $input, "\r\n");
        }

        return (string) CLI::prompt($prompt);
    }
}
