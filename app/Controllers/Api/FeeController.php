<?php

namespace App\Controllers\Api;

use App\Models\FeePaymentModel;
use App\Models\NotificationModel;
use App\Models\StudentModel;
use Config\Database;

class FeeController extends ApiBaseController
{
    public function create()
    {
        $input         = $this->jsonInput();
        $studentId     = trim((string) ($input['studentId'] ?? ''));
        $month         = trim((string) ($input['month'] ?? ''));
        $amount        = (float) ($input['amount'] ?? 0);
        $paymentMethod = trim((string) ($input['paymentMethod'] ?? 'Cash'));
        $status        = trim((string) ($input['status'] ?? 'Paid'));
        $collectedBy   = trim((string) ($input['collectedBy'] ?? 'Admin Counter'));

        if ($studentId === '' || $month === '' || $amount <= 0) {
            return $this->fail('Student ID, month, and positive payment amount are required.', 422);
        }

        if (! in_array($paymentMethod, ['Cash', 'Card', 'Online / Bank Transfer'], true)) {
            return $this->fail('Invalid payment method.', 422);
        }

        if (! in_array($status, ['Paid', 'Pending', 'Overdue'], true)) {
            return $this->fail('Invalid fee payment status.', 422);
        }

        $studentModel = new StudentModel();
        $student      = $studentModel->find($studentId);
        if (! $student) {
            return $this->fail('Student not found.', 404);
        }

        $studentName = trim((string) $student['first_name'] . ' ' . (string) $student['last_name']);
        $grade       = (string) $student['grade'];
        $model       = new FeePaymentModel();

        if ($status === 'Paid') {
            $alreadyPaid = $model
                ->where('student_id', $studentId)
                ->where('month', $month)
                ->where('status', 'Paid')
                ->first();
            if ($alreadyPaid !== null) {
                return $this->fail('A paid fee record already exists for this student and month (' . $month . ').', 409);
            }
        }

        $db = Database::connect();
        $db->transBegin();

        if ($status === 'Paid') {
            // Remove superseded pending/overdue placeholder for the same student and billing month
            $model
                ->where('student_id', $studentId)
                ->where('month', $month)
                ->whereIn('status', ['Pending', 'Overdue'])
                ->delete();
        }

        $receiptNum = 'REC-' . date('Y') . '-' . random_int(1000, 9999);
        while ($model->find($receiptNum) !== null) {
            $receiptNum = 'REC-' . date('Y') . '-' . random_int(1000, 9999);
        }

        $now = date('Y-m-d H:i:s');
        $row = [
            'id'             => $receiptNum,
            'student_id'     => $studentId,
            'student_name'   => $studentName,
            'grade'          => $grade,
            'month'          => $month,
            'amount'         => $amount,
            'date'           => date('Y-m-d'),
            'payment_method' => $paymentMethod,
            'status'         => $status,
            'collected_by'   => $collectedBy !== '' ? $collectedBy : 'Admin Counter',
            'created_at'     => $now,
        ];

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        $notifModel = new NotificationModel();
        $notifModel->insert([
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => ($status === 'Paid' ? 'Payment Received: ' : 'Fee Invoice Recorded: ') . $studentName,
            'message'    => 'Tuition fee ' . strtolower($status) . ' of LKR ' . number_format($amount) . ' for ' . $month . ' (' . $paymentMethod . ').',
            'type'       => $status === 'Paid' ? 'success' : 'info',
            'date'       => 'Today',
            'target'     => 'students',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($status === 'Paid') {
            $this->recalculateSalariesForMonth($month);
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to record fee payment.', 500);
        }
        $db->transCommit();

        return $this->ok(['fee' => FeePaymentModel::formatRow($row)], 201);
    }
}
