<?php

namespace App\Models;

use CodeIgniter\Model;

class AssignmentSubmissionModel extends Model
{
    protected $table            = 'assignment_submissions';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'assignment_id',
        'student_id',
        'student_name',
        'submitted_date',
        'file_url',
        'answer_text',
        'status',
        'score',
        'feedback',
        'created_at',
    ];

    protected $validationRules = [
        'assignment_id'  => 'required|max_length[50]',
        'student_id'     => 'required|max_length[30]',
        'student_name'   => 'required|max_length[150]',
        'submitted_date' => 'required|valid_date[Y-m-d]',
        'status'         => 'required|in_list[Submitted,Graded]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'            => $row['id'],
            'assignmentId'  => $row['assignment_id'],
            'studentId'     => $row['student_id'],
            'studentName'   => $row['student_name'],
            'submittedDate' => $row['submitted_date'],
            'fileUrl'       => $row['file_url'] ?: null,
            'answerText'    => $row['answer_text'] ?: null,
            'status'        => $row['status'],
            'score'         => $row['score'] !== null ? (float) $row['score'] : null,
            'feedback'      => $row['feedback'] ?: null,
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
