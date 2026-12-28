<?php

namespace App\Controllers\Api;

use App\Models\AdminModel;
use App\Models\AssignmentModel;
use App\Models\AssignmentSubmissionModel;
use App\Models\AttendanceRecordModel;
use App\Models\ChatMessageModel;
use App\Models\EnrollmentRequestModel;
use App\Models\ExamMarkModel;
use App\Models\FeePaymentModel;
use App\Models\InstituteSettingModel;
use App\Models\NotificationModel;
use App\Models\StudentModel;
use App\Models\StudyMaterialModel;
use App\Models\TeacherModel;
use App\Models\TeacherRemarkModel;
use App\Models\TeacherSalaryModel;
use App\Models\TuitionClassModel;

class BootstrapController extends ApiBaseController
{
    public function index()
    {
        $session            = session();
        $isLoggedIn         = (bool) $session->get('is_logged_in');
        $role               = $session->get('user_role');
        $userId             = (string) $session->get('user_id');
        $mustChangePassword = $isLoggedIn && $role === 'admin' && (bool) $session->get('must_change_password');

        $adminModel        = new AdminModel();
        $instituteModel    = new InstituteSettingModel();
        $teacherModel      = new TeacherModel();
        $classModel        = new TuitionClassModel();
        $notificationModel = new NotificationModel();
        $dashboardCtrl     = new DashboardController();

        $adminSetupRequired = $adminModel->countAllResults() === 0;

        // Public bootstrap never exposes private teacher phone/email or any student/fee records.
        $payload = [
            'backend'            => 'codeigniter4',
            'authenticated'      => $isLoggedIn,
            'role'               => $isLoggedIn ? $role : null,
            'currentUserId'      => $isLoggedIn ? $userId : null,
            'adminSetupRequired' => $adminSetupRequired,
            'mustChangePassword' => $mustChangePassword,
            'institute'          => $instituteModel->getInfo(),
            'teachers'           => $teacherModel->getAllPublicFormatted(),
            'classes'            => $classModel->getAllFormatted(),
            'students'           => [],
            'attendance'         => [],
            'fees'               => [],
            'notifications'      => [],
            'remarks'            => [],
            'examMarks'          => [],
            'enrollments'        => [],
            'assignments'        => [],
            'submissions'        => [],
            'studyMaterials'     => [],
            'messages'           => [],
            'salaries'           => [],
            'stats'              => [
                'totalStudents'   => 0,
                'todayAttendance' => 0,
                'pendingFees'     => 0,
                'activeClasses'   => count(array_filter(
                    $classModel->getAllFormatted(),
                    static fn (array $c): bool => ($c['status'] ?? '') === 'Active'
                )),
            ],
            'currentStudent'     => null,
            'currentTeacher'     => null,
        ];

        $allNotifs = $notificationModel->getAllFormatted();

        if (! $isLoggedIn) {
            $payload['notifications'] = array_values(array_filter(
                $allNotifs,
                static fn (array $n): bool => $n['target'] === 'all'
            ));
            return $this->ok($payload);
        }

        // If admin has a temporary seeded password, require changing it before hydrating private records.
        if ($mustChangePassword) {
            return $this->ok($payload);
        }

        $studentModel    = new StudentModel();
        $attendanceModel = new AttendanceRecordModel();
        $feeModel        = new FeePaymentModel();
        $remarkModel     = new TeacherRemarkModel();
        $examModel       = new ExamMarkModel();
        $enrollModel     = new EnrollmentRequestModel();
        $assignModel     = new AssignmentModel();
        $subModel        = new AssignmentSubmissionModel();
        $materialModel   = new StudyMaterialModel();
        $messageModel    = new ChatMessageModel();
        $salaryModel     = new TeacherSalaryModel();

        if ($role === 'admin') {
            $payload['teachers']       = $teacherModel->getAllFormatted();
            $payload['students']       = $studentModel->getAllFormatted();
            $payload['attendance']     = $attendanceModel->getAllFormatted();
            $payload['fees']           = $feeModel->getAllFormatted();
            $payload['notifications']  = $allNotifs;
            $payload['remarks']        = $remarkModel->getAllFormatted();
            $payload['examMarks']      = $examModel->getAllFormatted();
            $payload['enrollments']    = $enrollModel->getAllFormatted();
            $payload['assignments']    = $assignModel->getAllFormatted();
            $payload['submissions']    = $subModel->getAllFormatted();
            $payload['studyMaterials'] = $materialModel->getAllFormatted();
            $payload['messages']       = $messageModel->getAllFormatted();
            $payload['salaries']       = $salaryModel->getAllFormatted();
            $payload['stats']          = $dashboardCtrl->computeStatsForRole('admin', $userId);
        } elseif ($role === 'teacher') {
            $teacher = $teacherModel->find($userId);
            if (! $teacher) {
                $session->destroy();
                $payload['authenticated'] = false;
                $payload['role']          = null;
                $payload['currentUserId'] = null;
                return $this->ok($payload);
            }

            $teacherClasses     = $this->getTeacherClasses($userId);
            $teacherClassIds    = array_column($teacherClasses, 'id');
            $allRawStudents     = $studentModel->orderBy('created_at', 'DESC')->findAll();
            $assignedStudents   = [];
            $assignedStudentIds = [];

            foreach ($allRawStudents as $studentRow) {
                if ($this->studentMatchesAnyClass($studentRow, $teacherClasses)) {
                    $assignedStudents[]   = StudentModel::formatRow($studentRow);
                    $assignedStudentIds[] = (string) $studentRow['id'];
                }
            }

            $teacherAssignments = array_values(array_filter(
                $assignModel->getAllFormatted(),
                static fn (array $a): bool => $a['teacherId'] === $userId || in_array($a['classId'], $teacherClassIds, true)
            ));
            $teacherAssignmentIds = array_column($teacherAssignments, 'id');

            $payload['currentTeacher'] = TeacherModel::formatRow($teacher);
            $payload['teachers']       = array_map(
                static fn (array $t): array => (string) $t['id'] === $userId
                    ? TeacherModel::formatRow($t)
                    : TeacherModel::formatPublicRow($t),
                $teacherModel->findAll()
            );
            $payload['students']       = $assignedStudents;
            $payload['attendance']     = array_values(array_filter(
                $attendanceModel->getAllFormatted(),
                static fn (array $a): bool => in_array($a['classId'], $teacherClassIds, true)
            ));
            $payload['fees']           = [];
            $payload['notifications']  = array_values(array_filter(
                $allNotifs,
                static fn (array $n): bool => in_array($n['target'], ['all', 'teachers'], true)
            ));
            $payload['remarks']        = array_values(array_filter(
                $remarkModel->getAllFormatted(),
                static fn (array $r): bool => $r['teacherId'] === $userId && in_array($r['studentId'], $assignedStudentIds, true)
            ));
            $payload['examMarks']      = array_values(array_filter(
                $examModel->getAllFormatted(),
                static fn (array $e): bool => $e['teacherId'] === $userId && in_array($e['studentId'], $assignedStudentIds, true)
            ));
            $payload['assignments']    = $teacherAssignments;
            $payload['submissions']    = array_values(array_filter(
                $subModel->getAllFormatted(),
                static fn (array $s): bool => in_array($s['assignmentId'], $teacherAssignmentIds, true)
            ));
            $payload['studyMaterials'] = array_values(array_filter(
                $materialModel->getAllFormatted(),
                static fn (array $m): bool => in_array($m['classId'], $teacherClassIds, true)
            ));
            $payload['messages']       = array_values(array_filter(
                $messageModel->getAllFormatted(),
                static fn (array $m): bool => $m['senderId'] === $userId || $m['recipientId'] === $userId || $m['recipientId'] === 'all'
            ));
            $payload['salaries']       = array_values(array_filter(
                $salaryModel->getAllFormatted(),
                static fn (array $s): bool => $s['teacherId'] === $userId
            ));
            $payload['stats']          = $dashboardCtrl->computeStatsForRole('teacher', $userId);
        } elseif ($role === 'student') {
            $student = $studentModel->find($userId);
            if (! $student) {
                $session->destroy();
                $payload['authenticated'] = false;
                $payload['role']          = null;
                $payload['currentUserId'] = null;
                return $this->ok($payload);
            }

            $allRawClasses    = $classModel->findAll();
            $enrolledClassIds = [];
            foreach ($allRawClasses as $classRow) {
                if ($this->studentMatchesClass($student, $classRow)) {
                    $enrolledClassIds[] = (string) $classRow['id'];
                }
            }

            $payload['currentStudent'] = StudentModel::formatRow($student);
            $payload['students']       = [StudentModel::formatRow($student)];
            $payload['attendance']     = array_values(array_filter(
                $attendanceModel->getAllFormatted(),
                static fn (array $a): bool => $a['studentId'] === $userId
            ));
            $payload['fees']           = array_values(array_filter(
                $feeModel->getAllFormatted(),
                static fn (array $f): bool => $f['studentId'] === $userId
            ));
            $payload['notifications']  = array_values(array_filter(
                $allNotifs,
                static fn (array $n): bool => in_array($n['target'], ['all', 'students'], true)
            ));
            $payload['remarks']        = array_values(array_filter(
                $remarkModel->getAllFormatted(),
                static fn (array $r): bool => $r['studentId'] === $userId
            ));
            $payload['examMarks']      = array_values(array_filter(
                $examModel->getAllFormatted(),
                static fn (array $e): bool => $e['studentId'] === $userId
            ));
            $payload['assignments']    = array_values(array_filter(
                $assignModel->getAllFormatted(),
                static fn (array $a): bool => in_array($a['classId'], $enrolledClassIds, true)
            ));
            $payload['submissions']    = array_values(array_filter(
                $subModel->getAllFormatted(),
                static fn (array $s): bool => $s['studentId'] === $userId
            ));
            $payload['studyMaterials'] = array_values(array_filter(
                $materialModel->getAllFormatted(),
                static fn (array $m): bool => in_array($m['classId'], $enrolledClassIds, true)
            ));
            $payload['messages']       = array_values(array_filter(
                $messageModel->getAllFormatted(),
                static fn (array $m): bool => $m['senderId'] === $userId || $m['recipientId'] === $userId || $m['recipientId'] === 'all'
            ));
            $payload['stats']          = $dashboardCtrl->computeStatsForRole('student', $userId);
        }

        return $this->ok($payload);
    }
}
