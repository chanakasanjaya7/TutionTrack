<?php

namespace App\Models;

use CodeIgniter\Model;

class AssignmentModel extends Model
{
    protected $table            = 'assignments';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'class_id',
        'class_name',
        'teacher_id',
        'teacher_name',
        'title',
        'description',
        'due_date',
        'max_score',
        'submissions_count',
        'created_at',
    ];

    protected $validationRules = [
        'class_id'     => 'required|max_length[30]',
        'class_name'   => 'required|max_length[180]',
        'teacher_id'   => 'required|max_length[30]',
        'teacher_name' => 'required|max_length[150]',
        'title'        => 'required|max_length[200]',
        'due_date'     => 'required|valid_date[Y-m-d]',
        'max_score'    => 'required|integer|greater_than[0]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'               => $row['id'],
            'classId'          => $row['class_id'],
            'className'        => $row['class_name'],
            'teacherId'        => $row['teacher_id'],
            'teacherName'      => $row['teacher_name'],
            'title'            => $row['title'],
            'description'      => $row['description'],
            'dueDate'          => $row['due_date'],
            'maxScore'         => (int) $row['max_score'],
            'submissionsCount' => (int) $row['submissions_count'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
