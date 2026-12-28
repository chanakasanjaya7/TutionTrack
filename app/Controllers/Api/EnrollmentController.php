<?php

namespace App\Controllers\Api;

use App\Models\EnrollmentRequestModel;
use App\Models\NotificationModel;
use App\Models\StudentModel;
use App\Models\TuitionClassModel;
use Config\Database;

class EnrollmentController extends ApiBaseController
{
    public function create()
    {
        $input = $this->jsonInput();
        $model = new EnrollmentRequestModel();
        $now   = date('Y-m-d H:i:s');

        $selectedClassId = trim((string) ($input['selectedClassId'] ?? ''));
        $className       = trim((string) ($input['selectedClassName'] ?? ''));
        if ($selectedClassId !== '') {
            $classModel = new TuitionClassModel();
            $cls        = $classModel->find($selectedClassId);
            if (! $cls) {
                return $this->fail('Selected class not found.', 422);
            }
            $className = $cls['subject'] . ' - ' . $cls['teacher_name'];
        } else {
            $selectedClassId = null;
        }

        $row = [
            'id'                  => 'ENR' . time() . random_int(10, 99),
            'student_name'        => trim((string) ($input['studentName'] ?? '')),
            'dob'                 => trim((string) ($input['dob'] ?? date('Y-m-d'))),
            'gender'              => trim((string) ($input['gender'] ?? 'Male')),
            'address'             => trim((string) ($input['address'] ?? '')),
            'student_phone'       => trim((string) ($input['studentPhone'] ?? '')),
            'guardian_name'       => trim((string) ($input['guardianName'] ?? '')),
            'guardian_phone'      => trim((string) ($input['guardianPhone'] ?? '')),
            'email'               => trim((string) ($input['email'] ?? '')),
            'grade'               => trim((string) ($input['grade'] ?? '')),
            'selected_class_id'   => $selectedClassId,
            'selected_class_name' => $className !== '' ? $className : 'General Enrollment',
            'date'                => date('Y-m-d'),
            'status'              => 'Pending',
            'created_at'          => $now,
        ];

        $db = Database::connect();
        $db->transBegin();

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        $notifModel = new NotificationModel();
        $notifModel->insert([
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => 'New Online Class Enrollment Request',
            'message'    => $row['student_name'] . ' has requested enrollment into ' . $row['selected_class_name'] . ' (' . $row['grade'] . ').',
            'type'       => 'info',
            'date'       => 'Today',
            'target'     => 'admin',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to submit enrollment request.', 500);
        }
        $db->transCommit();

        return $this->ok(['enrollment' => EnrollmentRequestModel::formatRow($row)], 201);
    }

    public function approve(string $id)
    {
        $enrollModel = new EnrollmentRequestModel();
        $req         = $enrollModel->find($id);
        if (! $req) {
            return $this->fail('Enrollment request not found.', 404);
        }

        if ((string) $req['status'] !== 'Pending') {
            return $this->fail('Enrollment request has already been processed.', 409);
        }

        $studentModel = new StudentModel();
        $email        = trim((string) ($req['email'] ?? ''));
        if ($email !== '' && $studentModel->where('email', $email)->first() !== null) {
            return $this->fail('A student account with this email address already exists.', 409);
        }

        $subject    = explode(' - ', (string) $req['selected_class_name'])[0] ?? 'General';
        $monthlyFee = 0.0;
        if (! empty($req['selected_class_id'])) {
            $cls = (new TuitionClassModel())->find((string) $req['selected_class_id']);
            if ($cls) {
                $subject    = (string) $cls['subject'];
                $monthlyFee = (float) $cls['monthly_fee'];
            }
        }

        $parts        = preg_split('/\s+/', trim((string) $req['student_name']));
        $firstName    = $parts[0] ?? $req['student_name'];
        $lastName     = count($parts) > 1 ? implode(' ', array_slice($parts, 1)) : 'Student';
        $now          = date('Y-m-d H:i:s');
        $tempPassword = bin2hex(random_bytes(5));

        $db = Database::connect();
        $db->transBegin();

        $newId      = $this->nextPrefixedId('students', 'STU' . date('Y'), 3);
        $studentRow = [
            'id'             => $newId,
            'first_name'     => $firstName,
            'last_name'      => $lastName,
            'dob'            => $req['dob'],
            'gender'         => $req['gender'],
            'address'        => $req['address'],
            'student_phone'  => $req['student_phone'],
            'guardian_name'  => $req['guardian_name'],
            'guardian_phone' => $req['guardian_phone'],
            'email'          => $email,
            'grade'          => $req['grade'],
            'stream'         => null,
            'subjects_json'  => json_encode([$subject]),
            'enrolled_date'  => date('Y-m-d'),
            'photo_url'      => null,
            'status'         => 'Active',
            'monthly_fee'    => $monthlyFee,
            'barcode'        => $newId,
            'password_hash'  => password_hash($tempPassword, PASSWORD_DEFAULT),
            'created_at'     => $now,
            'updated_at'     => $now,
        ];

        if (! $studentModel->insert($studentRow, false)) {
            $db->transRollback();
            return $this->fail('Failed to create student from enrollment.', 422, $studentModel->errors());
        }

        $enrollModel->update($id, ['status' => 'Approved']);

        $notifModel = new NotificationModel();
        $notifModel->insert([
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => 'Enrollment Approved: ' . $req['student_name'],
            'message'    => 'Enrollment application approved. Student ID assigned: ' . $newId . '.',
            'type'       => 'success',
            'date'       => 'Today',
            'target'     => 'all',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to approve enrollment request.', 500);
        }
        $db->transCommit();

        return $this->ok([
            'student'           => StudentModel::formatRow($studentRow),
            'enrollment'        => EnrollmentRequestModel::formatRow($enrollModel->find($id)),
            'temporaryPassword' => $tempPassword,
        ]);
    }

    public function reject(string $id)
    {
        $enrollModel = new EnrollmentRequestModel();
        $existing    = $enrollModel->find($id);
        if (! $existing) {
            return $this->fail('Enrollment request not found.', 404);
        }

        if ((string) $existing['status'] !== 'Pending') {
            return $this->fail('Enrollment request has already been processed.', 409);
        }

        $db = Database::connect();
        $db->transBegin();
        $enrollModel->update($id, ['status' => 'Rejected']);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to reject enrollment request.', 500);
        }
        $db->transCommit();

        return $this->ok(['enrollment' => EnrollmentRequestModel::formatRow($enrollModel->find($id))]);
    }
}
