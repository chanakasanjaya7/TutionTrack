<?php

namespace App\Models;

use CodeIgniter\Model;

class TeacherModel extends Model
{
    protected $table            = 'teachers';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'name',
        'title',
        'subject',
        'grades_json',
        'phone',
        'email',
        'qualification',
        'photo_url',
        'password_hash',
        'created_at',
        'updated_at',
    ];

    protected $validationRules = [
        'name'          => 'required|min_length[2]|max_length[150]',
        'title'         => 'required|min_length[2]|max_length[80]',
        'subject'       => 'required|min_length[2]|max_length[120]',
        'phone'         => 'required|max_length[40]',
        'email'         => 'required|valid_email|max_length[150]',
        'qualification' => 'required|max_length[255]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'            => $row['id'],
            'name'          => $row['name'],
            'title'         => $row['title'],
            'subject'       => $row['subject'],
            'grades'        => json_decode($row['grades_json'] ?? '[]', true) ?: [],
            'phone'         => $row['phone'],
            'email'         => $row['email'],
            'qualification' => $row['qualification'],
            'photoUrl'      => $row['photo_url'] ?: null,
        ];
    }

    public static function formatPublicRow(array $row): array
    {
        return [
            'id'            => $row['id'],
            'name'          => $row['name'],
            'title'         => $row['title'],
            'subject'       => $row['subject'],
            'grades'        => json_decode($row['grades_json'] ?? '[]', true) ?: [],
            'phone'         => '',
            'email'         => '',
            'qualification' => $row['qualification'],
            'photoUrl'      => $row['photo_url'] ?: null,
        ];
    }

    public function getAllFormatted(): array
    {
        return array_map([self::class, 'formatRow'], $this->findAll());
    }

    public function getAllPublicFormatted(): array
    {
        return array_map([self::class, 'formatPublicRow'], $this->findAll());
    }
}
