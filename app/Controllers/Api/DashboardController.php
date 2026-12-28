<?php

namespace App\Controllers\Api;

use App\Models\AttendanceRecordModel;
use App\Models\EnrollmentRequestModel;
use App\Models\FeePaymentModel;
use App\Models\StudentModel;
use App\Models\TeacherModel;
use App\Models\TeacherSalaryModel;
use App\Models\TuitionClassModel;

class DashboardController extends ApiBaseController
{
    public function stats()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');

        return $this->ok([
            'stats' => $this->computeStatsForRole($role, $userId),
        ]);
    }

    public function computeStatsForRole(string $role, string $userId): array
    {
        $todayStr        = date('Y-m-d');
        $studentModel    = new StudentModel();
        $teacherModel    = new TeacherModel();
        $classModel      = new TuitionClassModel();
        $attendanceModel = new AttendanceRecordModel();
        $feeModel        = new FeePaymentModel();
        $enrollModel     = new EnrollmentRequestModel();
        $salaryModel     = new TeacherSalaryModel();

        if ($role === 'admin') {
            $totalStudents      = $studentModel->countAllResults();
            $activeStudents     = $studentModel->where('status', 'Active')->countAllResults();
            $todayAttendance    = $attendanceModel->where('date', $todayStr)->countAllResults();
            $pendingFees        = $feeModel->whereIn('status', ['Pending', 'Overdue'])->countAllResults();
            $activeClasses      = $classModel->where('status', 'Active')->countAllResults();
            $pendingEnrollments = $enrollModel->where('status', 'Pending')->countAllResults();
            $totalTeachers      = $teacherModel->countAllResults();

            $paidRow    = $feeModel->selectSum('amount')->where('status', 'Paid')->first();
            $pendingRow = $feeModel->selectSum('amount')->whereIn('status', ['Pending', 'Overdue'])->first();
            $salRow     = $salaryModel->selectSum('net_payout')->where('status', 'Pending')->first();

            return [
                'totalStudents'         => (int) $totalStudents,
                'activeStudents'        => (int) $activeStudents,
                'todayAttendance'       => (int) $todayAttendance,
                'pendingFees'           => (int) $pendingFees,
                'activeClasses'         => (int) $activeClasses,
                'pendingEnrollments'    => (int) $pendingEnrollments,
                'totalTeachers'         => (int) $totalTeachers,
                'totalCollectedAmount'  => (float) ($paidRow['amount'] ?? 0),
                'pendingFeesAmount'     => (float) ($pendingRow['amount'] ?? 0),
                'pendingSalariesAmount' => (float) ($salRow['net_payout'] ?? 0),
            ];
        }

        if ($role === 'teacher') {
            $teacherClasses  = $this->getTeacherClasses($userId);
            $teacherClassIds = array_column($teacherClasses, 'id');
            $allStudents     = $studentModel->findAll();
            $assignedCount   = 0;

            foreach ($allStudents as $s) {
                if ($this->studentMatchesAnyClass($s, $teacherClasses)) {
                    $assignedCount++;
                }
            }

            $todayAtt = empty($teacherClassIds)
                ? 0
                : $attendanceModel->where('date', $todayStr)->whereIn('class_id', $teacherClassIds)->countAllResults();

            $activeClsCount = count(array_filter(
                $teacherClasses,
                static fn (array $c): bool => ($c['status'] ?? '') === 'Active'
            ));

            return [
                'totalStudents'   => $assignedCount,
                'todayAttendance' => (int) $todayAtt,
                'pendingFees'     => 0,
                'activeClasses'   => $activeClsCount,
            ];
        }

        if ($role === 'student') {
            $student          = $studentModel->find($userId);
            $allClasses       = $classModel->where('status', 'Active')->findAll();
            $enrolledClassCnt = 0;

            if ($student) {
                foreach ($allClasses as $cls) {
                    if ($this->studentMatchesClass($student, $cls)) {
                        $enrolledClassCnt++;
                    }
                }
            }

            $todayAtt    = $attendanceModel->where('student_id', $userId)->where('date', $todayStr)->countAllResults();
            $pendingFees = $feeModel->where('student_id', $userId)->whereIn('status', ['Pending', 'Overdue'])->countAllResults();

            return [
                'totalStudents'   => $student ? 1 : 0,
                'todayAttendance' => (int) $todayAtt,
                'pendingFees'     => (int) $pendingFees,
                'activeClasses'   => $enrolledClassCnt,
            ];
        }

        return [
            'totalStudents'   => 0,
            'todayAttendance' => 0,
            'pendingFees'     => 0,
            'activeClasses'   => $classModel->where('status', 'Active')->countAllResults(),
        ];
    }
}
