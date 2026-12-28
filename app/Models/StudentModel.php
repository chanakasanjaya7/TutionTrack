<?php

namespace App\Models;

use CodeIgniter\Model;

class StudentModel extends Model
{
    protected $table            = 'students';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'first_name',
        'last_name',
        'dob',
        'gender',
        'address',
        'student_phone',
        'guardian_name',
        'guardian_phone',
        'email',
        'grade',
        'stream',
        'subjects_json',
        'enrolled_date',
        'photo_url',
        'status',
        'monthly_fee',
        'barcode',
        'password_hash',
        'created_at',
        'updated_at',
    ];

    protected $validationRules = [
        'first_name'     => 'required|min_length[1]|max_length[100]',
        'last_name'      => 'required|min_length[1]|max_length[100]',
        'dob'            => 'required|valid_date[Y-m-d]',
        'gender'         => 'required|in_list[Male,Female,Other]',
        'student_phone'  => 'required|max_length[40]',
        'guardian_name'  => 'required|max_length[150]',
        'guardian_phone' => 'required|max_length[40]',
        'email'          => 'required|valid_email|max_length[150]',
        'grade'          => 'required|max_length[60]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'            => $row['id'],
            'firstName'     => $row['first_name'],
            'lastName'      => $row['last_name'],
            'dob'           => $row['dob'],
            'gender'        => $row['gender'],
            'address'       => $row['address'],
            'studentPhone'  => $row['student_phone'],
            'guardianName'  => $row['guardian_name'],
            'guardianPhone' => $row['guardian_phone'],
            'email'         => $row['email'],
            'grade'         => $row['grade'],
            'stream'        => $row['stream'] ?: null,
            'subjects'      => json_decode($row['subjects_json'] ?? '[]', true) ?: [],
            'enrolledDate'  => $row['enrolled_date'],
            'photoUrl'      => $row['photo_url'] ?: null,
            'status'        => $row['status'],
            'monthlyFee'    => (float) $row['monthly_fee'],
            'barcode'       => $row['barcode'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
