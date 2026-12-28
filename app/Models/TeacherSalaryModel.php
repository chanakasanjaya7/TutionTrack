<?php

namespace App\Models;

use CodeIgniter\Model;

class TeacherSalaryModel extends Model
{
    protected $table            = 'teacher_salaries';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'teacher_id',
        'teacher_name',
        'subject',
        'month',
        'active_students_count',
        'total_collected',
        'institute_commission',
        'net_payout',
        'status',
        'payout_date',
        'created_at',
    ];

    protected $validationRules = [
        'teacher_id'   => 'required|max_length[30]',
        'teacher_name' => 'required|max_length[150]',
        'subject'      => 'required|max_length[120]',
        'month'        => 'required|max_length[60]',
        'status'       => 'required|in_list[Paid,Pending]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'                  => $row['id'],
            'teacherId'           => $row['teacher_id'],
            'teacherName'         => $row['teacher_name'],
            'subject'             => $row['subject'],
            'month'               => $row['month'],
            'activeStudentsCount' => (int) $row['active_students_count'],
            'totalCollected'      => (float) $row['total_collected'],
            'instituteCommission' => (float) $row['institute_commission'],
            'netPayout'           => (float) $row['net_payout'],
            'status'              => $row['status'],
            'payoutDate'          => $row['payout_date'] ?: null,
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
