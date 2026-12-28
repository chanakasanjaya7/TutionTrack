<?php

namespace App\Controllers\Api;

use App\Models\AdminModel;
use App\Models\StudentModel;
use App\Models\TeacherModel;
use Config\Database;
use Config\Services;

class AuthController extends ApiBaseController
{
    private function isAdminSetupRequired(): bool
    {
        $adminModel = new AdminModel();
        return $adminModel->countAllResults() === 0;
    }

    private function validateStrongPassword(string $password): ?string
    {
        if (strlen($password) < 8) {
            return 'Password must be at least 8 characters long.';
        }
        if (! preg_match('/[A-Za-z]/', $password) || ! preg_match('/\d/', $password)) {
            return 'Password must contain at least one letter and one number.';
        }
        return null;
    }

    public function csrf()
    {
        return $this->ok();
    }

    public function setupStatus()
    {
        return $this->ok([
            'adminSetupRequired' => $this->isAdminSetupRequired(),
        ]);
    }

    public function setupAdmin()
    {
        $input    = $this->jsonInput();
        $username = trim((string) ($input['username'] ?? ''));
        $fullName = trim((string) ($input['fullName'] ?? 'Institute Administrator'));
        $email    = trim((string) ($input['email'] ?? ''));
        $password = (string) ($input['password'] ?? '');

        if (! preg_match('/^[A-Za-z0-9._-]{3,80}$/', $username)) {
            return $this->fail('Username must be 3-80 characters (letters, numbers, dot, underscore, hyphen).', 422);
        }

        if (mb_strlen($fullName) < 2 || mb_strlen($fullName) > 150) {
            return $this->fail('Full name must be between 2 and 150 characters.', 422);
        }

        if ($email !== '' && ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->fail('Please provide a valid email address.', 422);
        }

        $passwordError = $this->validateStrongPassword($password);
        if ($passwordError !== null) {
            return $this->fail($passwordError, 422);
        }

        $db         = Database::connect();
        $adminModel = new AdminModel();
        $hasFlag    = $db->fieldExists('must_change_password', 'admins');
        $now        = date('Y-m-d H:i:s');

        $db->transBegin();
        if ($adminModel->countAllResults() > 0) {
            $db->transRollback();
            return $this->fail('Administrator account already exists. Initial setup is locked.', 403);
        }

        $row = [
            'username'      => $username,
            'full_name'     => $fullName,
            'email'         => $email !== '' ? $email : null,
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'created_at'    => $now,
            'updated_at'    => $now,
        ];
        if ($hasFlag) {
            $row['must_change_password'] = 0;
        }

        if (! $adminModel->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $adminModel->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to create administrator account.', 500);
        }
        $db->transCommit();

        $session = session();
        $session->regenerate(true);
        $session->set([
            'is_logged_in'         => true,
            'user_role'            => 'admin',
            'user_id'              => $username,
            'user_name'            => $fullName,
            'must_change_password' => false,
        ]);

        return $this->ok([
            'role'               => 'admin',
            'adminSetupRequired' => false,
            'mustChangePassword' => false,
            'user'               => [
                'username'           => $username,
                'fullName'           => $fullName,
                'email'              => $row['email'],
                'mustChangePassword' => false,
            ],
        ], 201);
    }

    public function me()
    {
        $session = session();
        $setup   = $this->isAdminSetupRequired();

        if (! $session->get('is_logged_in')) {
            return $this->ok([
                'authenticated'      => false,
                'role'               => null,
                'user'               => null,
                'adminSetupRequired' => $setup,
                'mustChangePassword' => false,
            ]);
        }

        return $this->ok([
            'authenticated'      => true,
            'role'               => $session->get('user_role'),
            'userId'             => $session->get('user_id'),
            'userName'           => $session->get('user_name'),
            'adminSetupRequired' => $setup,
            'mustChangePassword' => (bool) $session->get('must_change_password'),
        ]);
    }

    public function login()
    {
        $input      = $this->jsonInput();
        $role       = trim((string) ($input['role'] ?? ''));
        $identifier = trim((string) ($input['identifier'] ?? ''));
        $password   = (string) ($input['password'] ?? '');

        if (! in_array($role, ['admin', 'teacher', 'student'], true)) {
            return $this->fail('Please select a valid role (student, teacher, or admin).', 422);
        }

        if ($identifier === '' || $password === '') {
            return $this->fail('Identifier and password are required.', 422);
        }

        $throttler = Services::throttler();
        $ipAddress = (string) $this->request->getIPAddress();
        $ipKey     = 'login_ip_' . md5($ipAddress);
        $acctKey   = 'login_acct_' . md5($ipAddress . '|' . $role . '|' . strtolower($identifier));

        if (! $throttler->check($ipKey, 25, 300) || ! $throttler->check($acctKey, 5, 300)) {
            $retryAfter = max(1, (int) $throttler->getTokenTime());
            $this->response->setHeader('Retry-After', (string) $retryAfter);
            return $this->fail(
                'Too many login attempts. Please wait ' . $retryAfter . ' seconds before trying again.',
                429
            );
        }

        $session = session();

        if ($role === 'admin') {
            $adminModel = new AdminModel();
            if ($adminModel->countAllResults() === 0) {
                return $this->fail('No administrator account configured yet. Complete initial admin setup first.', 403);
            }

            $admin = $adminModel->where('username', $identifier)->first();

            if (! $admin || ! password_verify($password, (string) $admin['password_hash'])) {
                return $this->fail('Invalid admin username or password.', 401);
            }

            $mustChange = (bool) ($admin['must_change_password'] ?? false);

            $session->regenerate(true);
            $session->set([
                'is_logged_in'         => true,
                'user_role'            => 'admin',
                'user_id'              => (string) $admin['username'],
                'user_name'            => (string) $admin['full_name'],
                'must_change_password' => $mustChange,
            ]);

            return $this->ok([
                'role'               => 'admin',
                'mustChangePassword' => $mustChange,
                'user'               => [
                    'username'           => $admin['username'],
                    'fullName'           => $admin['full_name'],
                    'email'              => $admin['email'],
                    'mustChangePassword' => $mustChange,
                ],
            ]);
        }

        if ($role === 'teacher') {
            $teacherModel    = new TeacherModel();
            $cleanPhone      = preg_replace('/\s+/', '', $identifier) ?? '';
            $teachers        = $teacherModel->findAll();
            $matchedTeacher  = null;
            $lowerIdentifier = strtolower($identifier);

            foreach ($teachers as $teacher) {
                $teacherPhone = preg_replace('/\s+/', '', (string) ($teacher['phone'] ?? '')) ?? '';
                if (
                    strtolower((string) $teacher['id']) === $lowerIdentifier ||
                    strtolower((string) $teacher['email']) === $lowerIdentifier ||
                    ($cleanPhone !== '' && $teacherPhone !== '' && $teacherPhone === $cleanPhone)
                ) {
                    $matchedTeacher = $teacher;
                    break;
                }
            }

            if (! $matchedTeacher || ! password_verify($password, (string) $matchedTeacher['password_hash'])) {
                return $this->fail('Invalid Teacher ID or password.', 401);
            }

            $session->regenerate(true);
            $session->set([
                'is_logged_in'         => true,
                'user_role'            => 'teacher',
                'user_id'              => (string) $matchedTeacher['id'],
                'user_name'            => (string) $matchedTeacher['name'],
                'must_change_password' => false,
            ]);

            return $this->ok([
                'role' => 'teacher',
                'user' => TeacherModel::formatRow($matchedTeacher),
            ]);
        }

        // Student / Parent exact identifier authentication
        $studentModel   = new StudentModel();
        $cleanPhone     = preg_replace('/\s+/', '', $identifier) ?? '';
        $students       = $studentModel->findAll();
        $matchedStudent = null;
        $lowerId        = strtolower($identifier);

        foreach ($students as $student) {
            $studentPhone = preg_replace('/\s+/', '', (string) ($student['student_phone'] ?? '')) ?? '';
            if (
                strtolower((string) $student['id']) === $lowerId ||
                strtolower((string) $student['barcode']) === $lowerId ||
                ($cleanPhone !== '' && $studentPhone !== '' && $studentPhone === $cleanPhone)
            ) {
                $matchedStudent = $student;
                break;
            }
        }

        if (! $matchedStudent || ! password_verify($password, (string) $matchedStudent['password_hash'])) {
            return $this->fail('Invalid Student ID or password.', 401);
        }

        $session->regenerate(true);
        $session->set([
            'is_logged_in'         => true,
            'user_role'            => 'student',
            'user_id'              => (string) $matchedStudent['id'],
            'user_name'            => (string) ($matchedStudent['first_name'] . ' ' . $matchedStudent['last_name']),
            'must_change_password' => false,
        ]);

        return $this->ok([
            'role' => 'student',
            'user' => StudentModel::formatRow($matchedStudent),
        ]);
    }

    public function changePassword()
    {
        $session         = session();
        $role            = (string) $session->get('user_role');
        $userId          = (string) $session->get('user_id');
        $input           = $this->jsonInput();
        $currentPassword = (string) ($input['currentPassword'] ?? '');
        $newPassword     = (string) ($input['newPassword'] ?? '');

        if ($currentPassword === '' || $newPassword === '') {
            return $this->fail('Current password and new password are required.', 422);
        }

        if ($currentPassword === $newPassword) {
            return $this->fail('New password must be different from your current password.', 422);
        }

        $passwordError = $this->validateStrongPassword($newPassword);
        if ($passwordError !== null) {
            return $this->fail($passwordError, 422);
        }

        $now = date('Y-m-d H:i:s');

        if ($role === 'admin') {
            $adminModel = new AdminModel();
            $admin      = $adminModel->where('username', $userId)->first();
            if (! $admin || ! password_verify($currentPassword, (string) $admin['password_hash'])) {
                return $this->fail('Current administrator password is incorrect.', 403);
            }

            $update = [
                'password_hash' => password_hash($newPassword, PASSWORD_DEFAULT),
                'updated_at'    => $now,
            ];
            if (Database::connect()->fieldExists('must_change_password', 'admins')) {
                $update['must_change_password'] = 0;
            }

            $adminModel->update($admin['id'], $update);
            $session->regenerate(true);
            $session->set('must_change_password', false);

            return $this->ok(['passwordUpdated' => true, 'mustChangePassword' => false]);
        }

        if ($role === 'teacher') {
            $teacherModel = new TeacherModel();
            $teacher      = $teacherModel->find($userId);
            if (! $teacher || ! password_verify($currentPassword, (string) $teacher['password_hash'])) {
                return $this->fail('Current teacher password is incorrect.', 403);
            }

            $teacherModel->update($userId, [
                'password_hash' => password_hash($newPassword, PASSWORD_DEFAULT),
                'updated_at'    => $now,
            ]);
            $session->regenerate(true);

            return $this->ok(['passwordUpdated' => true]);
        }

        if ($role === 'student') {
            $studentModel = new StudentModel();
            $student      = $studentModel->find($userId);
            if (! $student || ! password_verify($currentPassword, (string) $student['password_hash'])) {
                return $this->fail('Current student password is incorrect.', 403);
            }

            $studentModel->update($userId, [
                'password_hash' => password_hash($newPassword, PASSWORD_DEFAULT),
                'updated_at'    => $now,
            ]);
            $session->regenerate(true);

            return $this->ok(['passwordUpdated' => true]);
        }

        return $this->fail('Unsupported account role.', 403);
    }

    public function logout()
    {
        $session = session();
        $session->destroy();
        return $this->ok(['loggedOut' => true]);
    }
}
