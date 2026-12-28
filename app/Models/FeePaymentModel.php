<?php

namespace App\Models;

use CodeIgniter\Model;

class FeePaymentModel extends Model
{
    protected $table            = 'fee_payments';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'student_id',
        'student_name',
        'grade',
        'month',
        'amount',
        'date',
        'payment_method',
        'status',
        'collected_by',
        'created_at',
    ];

    protected $validationRules = [
        'student_id'     => 'required|max_length[30]',
        'student_name'   => 'required|max_length[150]',
        'grade'          => 'required|max_length[60]',
        'month'          => 'required|max_length[60]',
        'amount'         => 'required|numeric|greater_than[0]',
        'date'           => 'required|valid_date[Y-m-d]',
        'payment_method' => 'required|in_list[Cash,Card,Online / Bank Transfer]',
        'status'         => 'required|in_list[Paid,Pending,Overdue]',
        'collected_by'   => 'required|max_length[120]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'            => $row['id'],
            'studentId'     => $row['student_id'],
            'studentName'   => $row['student_name'],
            'grade'         => $row['grade'],
            'month'         => $row['month'],
            'amount'        => (float) $row['amount'],
            'date'          => $row['date'],
            'paymentMethod' => $row['payment_method'],
            'status'        => $row['status'],
            'collectedBy'   => $row['collected_by'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
