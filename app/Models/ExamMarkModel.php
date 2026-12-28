<?php

namespace App\Models;

use CodeIgniter\Model;

class ExamMarkModel extends Model
{
    protected $table            = 'exam_marks';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'student_id',
        'student_name',
        'grade',
        'subject',
        'exam_name',
        'marks',
        'max_marks',
        'grade_letter',
        'teacher_id',
        'teacher_name',
        'date',
        'created_at',
    ];

    protected $validationRules = [
        'student_id'   => 'required|max_length[30]',
        'student_name' => 'required|max_length[150]',
        'grade'        => 'required|max_length[60]',
        'subject'      => 'required|max_length[120]',
        'exam_name'    => 'required|max_length[160]',
        'marks'        => 'required|numeric',
        'max_marks'    => 'required|numeric|greater_than[0]',
        'grade_letter' => 'required|in_list[A,B,C,S,W]',
        'teacher_name' => 'required|max_length[150]',
        'date'         => 'required|valid_date[Y-m-d]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'studentId'   => $row['student_id'],
            'studentName' => $row['student_name'],
            'grade'       => $row['grade'],
            'subject'     => $row['subject'],
            'examName'    => $row['exam_name'],
            'marks'       => (float) $row['marks'],
            'maxMarks'    => (float) $row['max_marks'],
            'gradeLetter' => $row['grade_letter'],
            'teacherId'   => $row['teacher_id'] ?: 'ADMIN',
            'teacherName' => $row['teacher_name'],
            'date'        => $row['date'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
