<?php

namespace App\Controllers\Api;

use App\Models\NotificationModel;
use App\Models\TeacherModel;
use App\Models\TuitionClassModel;
use Config\Database;

class ClassController extends ApiBaseController
{
    public function create()
    {
        $input = $this->jsonInput();
        $model = new TuitionClassModel();

        $teacherId    = trim((string) ($input['teacherId'] ?? ''));
        $teacherModel = new TeacherModel();
        $teacher      = $teacherId !== '' ? $teacherModel->find($teacherId) : null;
        if (! $teacher) {
            return $this->fail('Assigned teacher not found.', 422);
        }

        $monthlyFee = (float) ($input['monthlyFee'] ?? 0);
        if ($monthlyFee < 0) {
            return $this->fail('Monthly fee cannot be negative.', 422);
        }

        $teacherName = trim((string) ($input['teacherName'] ?? ''));
        if ($teacherName === '') {
            $teacherName = (string) ($teacher['title'] ?: $teacher['name']);
        }

        $db = Database::connect();
        $db->transBegin();

        $newId = $this->nextPrefixedId('tuition_classes', 'CLS', 3);
        $now   = date('Y-m-d H:i:s');
        $row   = [
            'id'           => $newId,
            'subject'      => trim((string) ($input['subject'] ?? '')),
            'teacher_id'   => $teacherId,
            'teacher_name' => $teacherName,
            'grade'        => trim((string) ($input['grade'] ?? '')),
            'stream'       => ! empty($input['stream']) ? trim((string) $input['stream']) : null,
            'day'          => trim((string) ($input['day'] ?? 'Monday')),
            'start_time'   => trim((string) ($input['startTime'] ?? '')),
            'end_time'     => trim((string) ($input['endTime'] ?? '')),
            'room'         => trim((string) ($input['room'] ?? '')),
            'monthly_fee'  => $monthlyFee,
            'status'       => trim((string) ($input['status'] ?? 'Active')),
            'created_at'   => $now,
            'updated_at'   => $now,
        ];

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to create class schedule.', 500);
        }
        $db->transCommit();

        return $this->ok(['classItem' => TuitionClassModel::formatRow($row)], 201);
    }

    public function update(string $id)
    {
        $model    = new TuitionClassModel();
        $existing = $model->find($id);
        if (! $existing) {
            return $this->fail('Class not found.', 404);
        }

        $input     = $this->jsonInput();
        $teacherId = trim((string) ($input['teacherId'] ?? $existing['teacher_id']));
        $teacher   = (new TeacherModel())->find($teacherId);
        if (! $teacher) {
            return $this->fail('Assigned teacher not found.', 422);
        }

        $monthlyFee = isset($input['monthlyFee']) ? (float) $input['monthlyFee'] : (float) $existing['monthly_fee'];
        if ($monthlyFee < 0) {
            return $this->fail('Monthly fee cannot be negative.', 422);
        }

        $teacherName = trim((string) ($input['teacherName'] ?? $existing['teacher_name']));
        if ($teacherName === '') {
            $teacherName = (string) ($teacher['title'] ?: $teacher['name']);
        }

        $data = [
            'subject'      => trim((string) ($input['subject'] ?? $existing['subject'])),
            'teacher_id'   => $teacherId,
            'teacher_name' => $teacherName,
            'grade'        => trim((string) ($input['grade'] ?? $existing['grade'])),
            'stream'       => array_key_exists('stream', $input) ? ($input['stream'] ?: null) : $existing['stream'],
            'day'          => trim((string) ($input['day'] ?? $existing['day'])),
            'start_time'   => trim((string) ($input['startTime'] ?? $existing['start_time'])),
            'end_time'     => trim((string) ($input['endTime'] ?? $existing['end_time'])),
            'room'         => trim((string) ($input['room'] ?? $existing['room'])),
            'monthly_fee'  => $monthlyFee,
            'status'       => trim((string) ($input['status'] ?? $existing['status'])),
            'updated_at'   => date('Y-m-d H:i:s'),
        ];

        $db = Database::connect();
        $db->transBegin();

        if (! $model->update($id, $data)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update class schedule.', 500);
        }
        $db->transCommit();

        return $this->ok(['classItem' => TuitionClassModel::formatRow($model->find($id))]);
    }

    public function delete(string $id)
    {
        $model  = new TuitionClassModel();
        $target = $model->find($id);
        if (! $target) {
            return $this->fail('Class not found.', 404);
        }

        $db = Database::connect();
        $db->transBegin();

        $model->delete($id);

        $notifModel = new NotificationModel();
        $notifModel->insert([
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => 'Class Schedule Update: ' . $target['grade'] . ' ' . $target['subject'],
            'message'    => $target['subject'] . ' conducted by ' . $target['teacher_name'] . ' has been canceled or rescheduled.',
            'type'       => 'warning',
            'date'       => 'Today',
            'target'     => 'all',
            'is_read'    => 0,
            'created_at' => date('Y-m-d H:i:s'),
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to delete class schedule.', 500);
        }
        $db->transCommit();

        return $this->ok(['deletedId' => $id]);
    }
}
