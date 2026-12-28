<?php

namespace App\Models;

use CodeIgniter\Model;

class AdminModel extends Model
{
    protected $table            = 'admins';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'username',
        'full_name',
        'email',
        'password_hash',
        'must_change_password',
        'created_at',
        'updated_at',
    ];

    protected $validationRules = [
        'username'  => 'required|min_length[3]|max_length[80]',
        'full_name' => 'required|min_length[2]|max_length[150]',
    ];
}
