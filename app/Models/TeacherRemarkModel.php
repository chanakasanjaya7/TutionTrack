<?php

namespace App\Models;

use CodeIgniter\Model;

class TeacherRemarkModel extends Model
{
    protected $table            = 'teacher_remarks';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'student_id',
        'student_name',
        'teacher_id',
        'teacher_name',
        'subject',
        'remark',
        'category',
        'date',
        'created_at',
    ];

    protected $validationRules = [
        'student_id'   => 'required|max_length[30]',
        'student_name' => 'required|max_length[150]',
        'teacher_name' => 'required|max_length[150]',
        'subject'      => 'required|max_length[120]',
        'remark'       => 'required|min_length[1]',
        'category'     => 'required|in_list[Academic,Behavior,Attendance,Reminder]',
        'date'         => 'required|valid_date[Y-m-d]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'studentId'   => $row['student_id'],
            'studentName' => $row['student_name'],
            'teacherId'   => $row['teacher_id'] ?: 'ADMIN',
            'teacherName' => $row['teacher_name'],
            'subject'     => $row['subject'],
            'remark'      => $row['remark'],
            'category'    => $row['category'],
            'date'        => $row['date'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
