<?php

namespace App\Models;

use CodeIgniter\Model;

class AttendanceRecordModel extends Model
{
    protected $table            = 'attendance_records';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'student_id',
        'student_name',
        'grade',
        'class_id',
        'class_name',
        'date',
        'time',
        'status',
        'created_at',
    ];

    protected $validationRules = [
        'student_id'   => 'required|max_length[30]',
        'student_name' => 'required|max_length[150]',
        'grade'        => 'required|max_length[60]',
        'class_id'     => 'required|max_length[30]',
        'class_name'   => 'required|max_length[180]',
        'date'         => 'required|valid_date[Y-m-d]',
        'status'       => 'required|in_list[Present,Absent,Late]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'studentId'   => $row['student_id'],
            'studentName' => $row['student_name'],
            'grade'       => $row['grade'],
            'classId'     => $row['class_id'],
            'className'   => $row['class_name'],
            'date'        => $row['date'],
            'time'        => $row['time'],
            'status'      => $row['status'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
