<?php

namespace App\Controllers\Api;

use App\Models\NotificationModel;
use App\Models\StudentModel;
use Config\Database;

class StudentController extends ApiBaseController
{
    public function show(string $id)
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');

        if ($role === 'student' && $userId !== $id) {
            return $this->fail('You can only access your own student profile.', 403);
        }

        $model   = new StudentModel();
        $student = $model->find($id);
        if (! $student) {
            return $this->fail('Student not found.', 404);
        }

        if ($role === 'teacher' && ! $this->teacherCanAccessStudent($userId, $student)) {
            return $this->fail('You can only access students assigned to your classes.', 403);
        }

        return $this->ok(['student' => StudentModel::formatRow($student)]);
    }

    public function create()
    {
        $input = $this->jsonInput();
        $model = new StudentModel();

        $subjectsRaw = $input['subjects'] ?? [];
        if (is_string($subjectsRaw)) {
            $decoded     = json_decode($subjectsRaw, true);
            $subjectsRaw = is_array($decoded) ? $decoded : array_filter(array_map('trim', explode(',', $subjectsRaw)));
        }
        if (! is_array($subjectsRaw)) {
            $subjectsRaw = [];
        }

        $email      = trim((string) ($input['email'] ?? ''));
        $monthlyFee = (float) ($input['monthlyFee'] ?? 0);
        if ($monthlyFee < 0) {
            return $this->fail('Monthly fee cannot be negative.', 422);
        }

        if ($email !== '' && $model->where('email', $email)->first() !== null) {
            return $this->fail('A student with this email address already exists.', 409);
        }

        $providedPass = isset($input['password']) && is_string($input['password']) ? trim($input['password']) : '';
        if ($providedPass !== '' && (strlen($providedPass) < 8 || ! preg_match('/[A-Za-z]/', $providedPass) || ! preg_match('/\d/', $providedPass))) {
            return $this->fail('Password must be at least 8 characters and include letters and numbers.', 422);
        }

        $photoUrl = null;
        try {
            $uploaded = $this->storeUploadedFile('photo', 'students', ['jpg', 'jpeg', 'png', 'webp'], 4096);
            if ($uploaded) {
                $photoUrl = $uploaded;
            } elseif (! empty($input['photoUrl']) && is_string($input['photoUrl'])) {
                $photoUrl = $this->validateSafeHttpUrl($input['photoUrl']);
            }
        } catch (\RuntimeException $e) {
            return $this->fail($e->getMessage(), 422);
        }

        $db = Database::connect();
        $db->transBegin();

        $newId         = $this->nextPrefixedId('students', 'STU' . date('Y'), 3);
        $generatedTemp = $providedPass === '' ? bin2hex(random_bytes(5)) : null;
        $plainPassword = $providedPass !== '' ? $providedPass : $generatedTemp;
        $now           = date('Y-m-d H:i:s');
        $row           = [
            'id'             => $newId,
            'first_name'     => trim((string) ($input['firstName'] ?? '')),
            'last_name'      => trim((string) ($input['lastName'] ?? '')),
            'dob'            => trim((string) ($input['dob'] ?? '')),
            'gender'         => trim((string) ($input['gender'] ?? 'Male')),
            'address'        => trim((string) ($input['address'] ?? '')),
            'student_phone'  => trim((string) ($input['studentPhone'] ?? '')),
            'guardian_name'  => trim((string) ($input['guardianName'] ?? '')),
            'guardian_phone' => trim((string) ($input['guardianPhone'] ?? '')),
            'email'          => $email,
            'grade'          => trim((string) ($input['grade'] ?? '')),
            'stream'         => ! empty($input['stream']) ? trim((string) $input['stream']) : null,
            'subjects_json'  => json_encode(array_values($subjectsRaw)),
            'enrolled_date'  => date('Y-m-d'),
            'photo_url'      => $photoUrl,
            'status'         => 'Active',
            'monthly_fee'    => $monthlyFee,
            'barcode'        => $newId,
            'password_hash'  => password_hash($plainPassword, PASSWORD_DEFAULT),
            'created_at'     => $now,
            'updated_at'     => $now,
        ];

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        $notifModel = new NotificationModel();
        $notifModel->insert([
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => 'New student registered: ' . $row['first_name'] . ' ' . $row['last_name'],
            'message'    => 'Enrolled into ' . $row['grade'] . ($row['stream'] ? ' - ' . $row['stream'] : '') . '.',
            'type'       => 'info',
            'date'       => 'Today',
            'target'     => 'admin',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to register student record.', 500);
        }
        $db->transCommit();

        $response = ['student' => StudentModel::formatRow($row)];
        if ($generatedTemp !== null) {
            $response['temporaryPassword'] = $generatedTemp;
        }

        return $this->ok($response, 201);
    }

    public function update(string $id)
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');

        if ($role === 'student' && $userId !== $id) {
            return $this->fail('You can only update your own profile.', 403);
        }

        $model    = new StudentModel();
        $existing = $model->find($id);
        if (! $existing) {
            return $this->fail('Student not found.', 404);
        }

        if ($role === 'teacher' && ! $this->teacherCanAccessStudent($userId, $existing)) {
            return $this->fail('You can only update students assigned to your classes.', 403);
        }

        $input = $this->jsonInput();
        $email = trim((string) ($input['email'] ?? $existing['email']));
        if ($email !== '' && $email !== $existing['email']) {
            $duplicate = $model->where('email', $email)->where('id !=', $id)->first();
            if ($duplicate !== null) {
                return $this->fail('Another student is already using this email address.', 409);
            }
        }

        $data = [
            'address'        => trim((string) ($input['address'] ?? $existing['address'])),
            'student_phone'  => trim((string) ($input['studentPhone'] ?? $existing['student_phone'])),
            'guardian_phone' => trim((string) ($input['guardianPhone'] ?? $existing['guardian_phone'])),
            'email'          => $email,
            'updated_at'     => date('Y-m-d H:i:s'),
        ];

        // Only admin or teacher can alter identity/academic details
        if (in_array($role, ['admin', 'teacher'], true)) {
            $data['first_name']    = trim((string) ($input['firstName'] ?? $existing['first_name']));
            $data['last_name']     = trim((string) ($input['lastName'] ?? $existing['last_name']));
            $data['dob']           = trim((string) ($input['dob'] ?? $existing['dob']));
            $data['gender']        = trim((string) ($input['gender'] ?? $existing['gender']));
            $data['guardian_name'] = trim((string) ($input['guardianName'] ?? $existing['guardian_name']));

            if (isset($input['grade'])) {
                $data['grade'] = trim((string) $input['grade']);
            }
            if (array_key_exists('stream', $input)) {
                $data['stream'] = $input['stream'] !== '' ? trim((string) $input['stream']) : null;
            }
            if (isset($input['subjects'])) {
                $subjects = $input['subjects'];
                if (is_string($subjects)) {
                    $decoded  = json_decode($subjects, true);
                    $subjects = is_array($decoded) ? $decoded : array_filter(array_map('trim', explode(',', $subjects)));
                }
                if (is_array($subjects)) {
                    $data['subjects_json'] = json_encode(array_values($subjects));
                }
            }
        }

        // Only admin can modify billing, account status, or reset student passwords directly
        if ($role === 'admin') {
            if (isset($input['status']) && in_array($input['status'], ['Active', 'Inactive'], true)) {
                $data['status'] = $input['status'];
            }
            if (isset($input['monthlyFee'])) {
                $fee = (float) $input['monthlyFee'];
                if ($fee < 0) {
                    return $this->fail('Monthly fee cannot be negative.', 422);
                }
                $data['monthly_fee'] = $fee;
            }
            if (! empty($input['password']) && is_string($input['password'])) {
                if (strlen($input['password']) < 8) {
                    return $this->fail('Password must be at least 8 characters long.', 422);
                }
                $data['password_hash'] = password_hash($input['password'], PASSWORD_DEFAULT);
            }
        } elseif ($role === 'student' && ! empty($input['newPassword']) && is_string($input['newPassword'])) {
            $currentPassword = (string) ($input['currentPassword'] ?? '');
            if ($currentPassword === '' || ! password_verify($currentPassword, (string) $existing['password_hash'])) {
                return $this->fail('Current password is incorrect.', 403);
            }
            if (strlen($input['newPassword']) < 8) {
                return $this->fail('New password must be at least 8 characters long.', 422);
            }
            $data['password_hash'] = password_hash($input['newPassword'], PASSWORD_DEFAULT);
        }

        try {
            $uploaded = $this->storeUploadedFile('photo', 'students', ['jpg', 'jpeg', 'png', 'webp'], 4096);
            if ($uploaded) {
                $data['photo_url'] = $uploaded;
            }
        } catch (\RuntimeException $e) {
            return $this->fail($e->getMessage(), 422);
        }

        $db = Database::connect();
        $db->transBegin();

        if (! $model->update($id, $data)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update student profile.', 500);
        }
        $db->transCommit();

        $updated = $model->find($id);
        return $this->ok(['student' => StudentModel::formatRow($updated)]);
    }

    public function delete(string $id)
    {
        $model = new StudentModel();
        if (! $model->find($id)) {
            return $this->fail('Student not found.', 404);
        }

        $db = Database::connect();
        $db->transBegin();
        $model->delete($id);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to delete student record.', 500);
        }
        $db->transCommit();

        return $this->ok(['deletedId' => $id]);
    }
}
