<?php

namespace App\Models;

use CodeIgniter\Model;

class TuitionClassModel extends Model
{
    protected $table            = 'tuition_classes';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'subject',
        'teacher_id',
        'teacher_name',
        'grade',
        'stream',
        'day',
        'start_time',
        'end_time',
        'room',
        'monthly_fee',
        'status',
        'created_at',
        'updated_at',
    ];

    protected $validationRules = [
        'subject'      => 'required|max_length[120]',
        'teacher_id'   => 'required|max_length[30]',
        'teacher_name' => 'required|max_length[120]',
        'grade'        => 'required|max_length[60]',
        'day'          => 'required|in_list[Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday]',
        'start_time'   => 'required|max_length[30]',
        'end_time'     => 'required|max_length[30]',
        'room'         => 'required|max_length[100]',
        'monthly_fee'  => 'required|numeric',
        'status'       => 'required|in_list[Active,Canceled,Postponed]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'subject'     => $row['subject'],
            'teacherId'   => $row['teacher_id'],
            'teacherName' => $row['teacher_name'],
            'grade'       => $row['grade'],
            'stream'      => $row['stream'] ?: null,
            'day'         => $row['day'],
            'startTime'   => $row['start_time'],
            'endTime'     => $row['end_time'],
            'room'        => $row['room'],
            'monthlyFee'  => (float) $row['monthly_fee'],
            'status'      => $row['status'],
        ];
    }

    public function getAllFormatted(): array
    {
        return array_map([self::class, 'formatRow'], $this->findAll());
    }
}
