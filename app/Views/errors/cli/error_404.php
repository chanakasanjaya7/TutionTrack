<?php

use CodeIgniter\CLI\CLI;

CLI::error('ERROR: ' . ($code ?? '404'));
CLI::write($message ?? 'The requested command or route was not found.');
CLI::newLine();
