<?php

namespace App\Controllers\Api;

use App\Models\FeePaymentModel;
use App\Models\TeacherSalaryModel;
use Config\Database;

class SalaryController extends ApiBaseController
{
    public function updateStatus(string $id)
    {
        $model    = new TeacherSalaryModel();
        $existing = $model->find($id);
        if (! $existing) {
            return $this->fail('Salary record not found.', 404);
        }

        $input  = $this->jsonInput();
        $status = trim((string) ($input['status'] ?? ''));
        if (! in_array($status, ['Paid', 'Pending'], true)) {
            return $this->fail('Invalid status value.', 422);
        }

        $payoutDate = $status === 'Paid' ? date('Y-m-d') : null;

        $db = Database::connect();
        $db->transBegin();
        $model->update($id, [
            'status'      => $status,
            'payout_date' => $payoutDate,
        ]);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update salary payout status.', 500);
        }
        $db->transCommit();

        return $this->ok(['salary' => TeacherSalaryModel::formatRow($model->find($id))]);
    }

    public function recalculate()
    {
        $input = $this->jsonInput();
        $month = trim((string) ($input['month'] ?? ''));

        if ($month === '') {
            $latestFee = (new FeePaymentModel())->orderBy('created_at', 'DESC')->first();
            $month     = $latestFee && ! empty($latestFee['month']) ? (string) $latestFee['month'] : date('F Y');
        }

        $db = Database::connect();
        $db->transBegin();
        $salaries = $this->recalculateSalariesForMonth($month);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to recalculate teacher salaries.', 500);
        }
        $db->transCommit();

        return $this->ok([
            'month'    => $month,
            'salaries' => $salaries,
        ]);
    }
}
