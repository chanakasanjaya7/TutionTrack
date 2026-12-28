<?php

namespace App\Controllers\Api;

use App\Models\AssignmentModel;
use App\Models\TeacherModel;
use App\Models\TeacherSalaryModel;
use App\Models\TuitionClassModel;
use Config\Database;

class TeacherController extends ApiBaseController
{
    public function create()
    {
        $input = $this->jsonInput();
        $model = new TeacherModel();

        $grades = $input['grades'] ?? [];
        if (is_string($grades)) {
            $decoded = json_decode($grades, true);
            $grades  = is_array($decoded) ? $decoded : array_filter(array_map('trim', explode(',', $grades)));
        }
        if (! is_array($grades)) {
            $grades = [];
        }

        $email = trim((string) ($input['email'] ?? ''));
        if ($email !== '' && $model->where('email', $email)->first() !== null) {
            return $this->fail('A teacher with this email address already exists.', 409);
        }

        $providedPass = isset($input['password']) && is_string($input['password']) ? trim($input['password']) : '';
        if ($providedPass !== '' && (strlen($providedPass) < 8 || ! preg_match('/[A-Za-z]/', $providedPass) || ! preg_match('/\d/', $providedPass))) {
            return $this->fail('Password must be at least 8 characters and include letters and numbers.', 422);
        }

        $db = Database::connect();
        $db->transBegin();

        $newId         = $this->nextPrefixedId('teachers', 'TCH', 3);
        $generatedTemp = $providedPass === '' ? bin2hex(random_bytes(5)) : null;
        $plainPassword = $providedPass !== '' ? $providedPass : $generatedTemp;
        $now           = date('Y-m-d H:i:s');
        $row           = [
            'id'            => $newId,
            'name'          => trim((string) ($input['name'] ?? '')),
            'title'         => trim((string) ($input['title'] ?? '')),
            'subject'       => trim((string) ($input['subject'] ?? '')),
            'grades_json'   => json_encode(array_values($grades)),
            'phone'         => trim((string) ($input['phone'] ?? '')),
            'email'         => $email,
            'qualification' => trim((string) ($input['qualification'] ?? '')),
            'photo_url'     => $this->validateSafeHttpUrl(isset($input['photoUrl']) ? (string) $input['photoUrl'] : null),
            'password_hash' => password_hash($plainPassword, PASSWORD_DEFAULT),
            'created_at'    => $now,
            'updated_at'    => $now,
        ];

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to create teacher record.', 500);
        }
        $db->transCommit();

        $response = ['teacher' => TeacherModel::formatRow($row)];
        if ($generatedTemp !== null) {
            $response['temporaryPassword'] = $generatedTemp;
        }

        return $this->ok($response, 201);
    }

    public function update(string $id)
    {
        $model    = new TeacherModel();
        $existing = $model->find($id);
        if (! $existing) {
            return $this->fail('Teacher not found.', 404);
        }

        $input = $this->jsonInput();
        $email = trim((string) ($input['email'] ?? $existing['email']));
        if ($email !== '' && $email !== $existing['email']) {
            if ($model->where('email', $email)->where('id !=', $id)->first() !== null) {
                return $this->fail('Another teacher is already using this email address.', 409);
            }
        }

        $gradesJson = $existing['grades_json'];
        if (isset($input['grades'])) {
            $grades = $input['grades'];
            if (is_string($grades)) {
                $decoded = json_decode($grades, true);
                $grades  = is_array($decoded) ? $decoded : array_filter(array_map('trim', explode(',', $grades)));
            }
            if (is_array($grades)) {
                $gradesJson = json_encode(array_values($grades));
            }
        }

        $data = [
            'name'          => trim((string) ($input['name'] ?? $existing['name'])),
            'title'         => trim((string) ($input['title'] ?? $existing['title'])),
            'subject'       => trim((string) ($input['subject'] ?? $existing['subject'])),
            'grades_json'   => $gradesJson,
            'phone'         => trim((string) ($input['phone'] ?? $existing['phone'])),
            'email'         => $email,
            'qualification' => trim((string) ($input['qualification'] ?? $existing['qualification'])),
            'updated_at'    => date('Y-m-d H:i:s'),
        ];

        if (array_key_exists('photoUrl', $input)) {
            $data['photo_url'] = $this->validateSafeHttpUrl($input['photoUrl'] ? (string) $input['photoUrl'] : null);
        }

        if (! empty($input['password']) && is_string($input['password'])) {
            $newPass = trim($input['password']);
            if (strlen($newPass) < 8) {
                return $this->fail('Password must be at least 8 characters long.', 422);
            }
            $data['password_hash'] = password_hash($newPass, PASSWORD_DEFAULT);
        }

        $db = Database::connect();
        $db->transBegin();

        if (! $model->update($id, $data)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update teacher record.', 500);
        }
        $db->transCommit();

        return $this->ok(['teacher' => TeacherModel::formatRow($model->find($id))]);
    }

    public function delete(string $id)
    {
        $model = new TeacherModel();
        if (! $model->find($id)) {
            return $this->fail('Teacher not found.', 404);
        }

        $classCount  = (new TuitionClassModel())->where('teacher_id', $id)->countAllResults();
        $assignCount = (new AssignmentModel())->where('teacher_id', $id)->countAllResults();
        $salCount    = (new TeacherSalaryModel())->where('teacher_id', $id)->countAllResults();

        if ($classCount > 0 || $assignCount > 0 || $salCount > 0) {
            return $this->fail(
                'Cannot delete teacher while classes, assignments, or salary records are linked to this teacher.',
                409
            );
        }

        $db = Database::connect();
        $db->transBegin();
        $model->delete($id);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to delete teacher record.', 500);
        }
        $db->transCommit();

        return $this->ok(['deletedId' => $id]);
    }
}
