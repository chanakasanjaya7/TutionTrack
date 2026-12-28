<?php

namespace App\Models;

use CodeIgniter\Model;

class InstituteSettingModel extends Model
{
    protected $table            = 'institute_settings';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'name',
        'tagline',
        'address',
        'phone',
        'email',
        'website',
        'principal',
        'currency',
        'updated_at',
    ];

    protected $validationRules = [
        'name'      => 'required|max_length[150]',
        'tagline'   => 'permit_empty|max_length[255]',
        'address'   => 'permit_empty|max_length[255]',
        'phone'     => 'permit_empty|max_length[100]',
        'email'     => 'permit_empty|valid_email|max_length[150]',
        'website'   => 'permit_empty|max_length[150]',
        'principal' => 'permit_empty|max_length[150]',
        'currency'  => 'required|max_length[10]',
    ];

    public function getInfo(): array
    {
        $row = $this->first();
        if (! $row) {
            return [
                'name'      => 'Sudarshi Institute',
                'tagline'   => 'Excellence in Tuition & Higher Education',
                'address'   => 'No. 45, Temple Road, Nugegoda, Sri Lanka',
                'phone'     => '+94 11 282 4590 / +94 77 123 4567',
                'email'     => 'info@sudarshi-institute.lk',
                'website'   => 'www.sudarshi-institute.lk',
                'principal' => 'Deshamanya Dr. S. Sudarshi',
                'currency'  => 'LKR',
            ];
        }

        return [
            'name'      => $row['name'],
            'tagline'   => $row['tagline'],
            'address'   => $row['address'],
            'phone'     => $row['phone'],
            'email'     => $row['email'],
            'website'   => $row['website'],
            'principal' => $row['principal'],
            'currency'  => $row['currency'],
        ];
    }
}
