<?php

namespace App\Models;

use CodeIgniter\Model;

class EnrollmentRequestModel extends Model
{
    protected $table            = 'enrollment_requests';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'student_name',
        'dob',
        'gender',
        'address',
        'student_phone',
        'guardian_name',
        'guardian_phone',
        'email',
        'grade',
        'selected_class_id',
        'selected_class_name',
        'date',
        'status',
        'created_at',
    ];

    protected $validationRules = [
        'student_name'        => 'required|max_length[150]',
        'dob'                 => 'required|valid_date[Y-m-d]',
        'gender'              => 'required|in_list[Male,Female,Other]',
        'student_phone'       => 'required|max_length[40]',
        'guardian_name'       => 'required|max_length[150]',
        'guardian_phone'      => 'required|max_length[40]',
        'email'               => 'required|valid_email|max_length[150]',
        'grade'               => 'required|max_length[60]',
        'selected_class_name' => 'required|max_length[180]',
        'status'              => 'required|in_list[Pending,Approved,Rejected]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'                => $row['id'],
            'studentName'       => $row['student_name'],
            'dob'               => $row['dob'],
            'gender'            => $row['gender'],
            'address'           => $row['address'],
            'studentPhone'      => $row['student_phone'],
            'guardianName'      => $row['guardian_name'],
            'guardianPhone'     => $row['guardian_phone'],
            'email'             => $row['email'],
            'grade'             => $row['grade'],
            'selectedClassId'   => $row['selected_class_id'] ?? '',
            'selectedClassName' => $row['selected_class_name'],
            'date'              => $row['date'],
            'status'            => $row['status'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
