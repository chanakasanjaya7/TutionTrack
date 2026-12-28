<?php

namespace App\Controllers\Api;

use App\Models\AttendanceRecordModel;
use App\Models\NotificationModel;
use App\Models\StudentModel;
use App\Models\TuitionClassModel;
use Config\Database;

class AttendanceController extends ApiBaseController
{
    public function mark()
    {
        $session   = session();
        $role      = (string) $session->get('user_role');
        $userId    = (string) $session->get('user_id');
        $input     = $this->jsonInput();
        $studentId = trim((string) ($input['studentId'] ?? ''));
        $classId   = trim((string) ($input['classId'] ?? ''));
        $status    = trim((string) ($input['status'] ?? 'Present'));

        if ($studentId === '' || $classId === '' || ! in_array($status, ['Present', 'Absent', 'Late'], true)) {
            return $this->fail('Valid studentId, classId, and status are required.', 422);
        }

        $studentModel = new StudentModel();
        $classModel   = new TuitionClassModel();
        $attModel     = new AttendanceRecordModel();

        $student = $studentModel->find($studentId);
        $cls     = $classModel->find($classId);
        if (! $student || ! $cls) {
            return $this->fail('Student or class not found.', 404);
        }

        if ($role === 'teacher') {
            if ((string) $cls['teacher_id'] !== $userId || ! $this->studentMatchesClass($student, $cls)) {
                return $this->fail('You can only mark attendance for students enrolled in your own classes.', 403);
            }
        }

        $today   = date('Y-m-d');
        $nowTime = date('h:i A');
        $now     = date('Y-m-d H:i:s');

        $db = Database::connect();
        $db->transBegin();

        $existing = $attModel
            ->where('student_id', $studentId)
            ->where('class_id', $classId)
            ->where('date', $today)
            ->first();

        $wasUpdated = false;
        if ($existing) {
            $wasUpdated  = true;
            $prevStatus  = (string) $existing['status'];
            $attModel->update($existing['id'], [
                'status' => $status,
                'time'   => $nowTime,
            ]);
            $savedRow = $attModel->find($existing['id']);
        } else {
            $prevStatus = '';
            $savedRow   = [
                'id'           => 'ATT' . time() . '-' . random_int(100, 999),
                'student_id'   => $studentId,
                'student_name' => $student['first_name'] . ' ' . $student['last_name'],
                'grade'        => $student['grade'],
                'class_id'     => $classId,
                'class_name'   => $cls['subject'] . ' - ' . $cls['teacher_name'],
                'date'         => $today,
                'time'         => $nowTime,
                'status'       => $status,
                'created_at'   => $now,
            ];
            $attModel->insert($savedRow, false);
        }

        if ($status === 'Absent' && $prevStatus !== 'Absent') {
            $notifModel = new NotificationModel();
            $notifModel->insert([
                'id'         => 'NOT' . time() . random_int(10, 99),
                'title'      => 'Absence Notice: ' . $savedRow['student_name'],
                'message'    => $savedRow['student_name'] . ' was recorded absent for ' . $cls['subject'] . ' on ' . $today . '.',
                'type'       => 'alert',
                'date'       => 'Today',
                'target'     => 'students',
                'is_read'    => 0,
                'created_at' => $now,
            ], false);
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to record attendance.', 500);
        }
        $db->transCommit();

        return $this->ok([
            'record'     => AttendanceRecordModel::formatRow($savedRow),
            'wasUpdated' => $wasUpdated,
        ], $wasUpdated ? 200 : 201);
    }

    public function batch()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $input   = $this->jsonInput();
        $records = $input['records'] ?? [];
        if (! is_array($records) || empty($records)) {
            return $this->fail('Attendance records array is required.', 422);
        }

        $studentModel = new StudentModel();
        $classModel   = new TuitionClassModel();
        $attModel     = new AttendanceRecordModel();

        // Validate all rows prior to opening transaction
        $validatedItems = [];
        foreach ($records as $index => $item) {
            if (! is_array($item)) {
                return $this->fail('Invalid attendance item at index ' . $index . '.', 422);
            }
            $studentId = trim((string) ($item['studentId'] ?? ''));
            $classId   = trim((string) ($item['classId'] ?? ''));
            $status    = trim((string) ($item['status'] ?? 'Present'));
            if ($studentId === '' || $classId === '' || ! in_array($status, ['Present', 'Absent', 'Late'], true)) {
                return $this->fail('Invalid studentId, classId, or status at index ' . $index . '.', 422);
            }

            $student = $studentModel->find($studentId);
            $cls     = $classModel->find($classId);
            if (! $student || ! $cls) {
                return $this->fail('Student or class not found for record at index ' . $index . '.', 404);
            }

            if ($role === 'teacher' && ((string) $cls['teacher_id'] !== $userId || ! $this->studentMatchesClass($student, $cls))) {
                return $this->fail('You can only mark attendance for students enrolled in your own classes.', 403);
            }

            $validatedItems[] = [
                'student' => $student,
                'class'   => $cls,
                'status'  => $status,
            ];
        }

        $today   = date('Y-m-d');
        $nowTime = date('h:i A');
        $now     = date('Y-m-d H:i:s');
        $saved   = [];

        $db = Database::connect();
        $db->transBegin();

        $notifModel = new NotificationModel();
        foreach ($validatedItems as $index => $entry) {
            $student   = $entry['student'];
            $cls       = $entry['class'];
            $status    = $entry['status'];
            $studentId = (string) $student['id'];
            $classId   = (string) $cls['id'];

            $existing = $attModel
                ->where('student_id', $studentId)
                ->where('class_id', $classId)
                ->where('date', $today)
                ->first();

            if ($existing) {
                $prevStatus = (string) $existing['status'];
                $attModel->update($existing['id'], [
                    'status' => $status,
                    'time'   => $nowTime,
                ]);
                $row = $attModel->find($existing['id']);
            } else {
                $prevStatus = '';
                $row        = [
                    'id'           => 'ATT' . time() . '-' . $index . random_int(10, 99),
                    'student_id'   => $studentId,
                    'student_name' => $student['first_name'] . ' ' . $student['last_name'],
                    'grade'        => $student['grade'],
                    'class_id'     => $classId,
                    'class_name'   => $cls['subject'] . ' - ' . $cls['teacher_name'],
                    'date'         => $today,
                    'time'         => $nowTime,
                    'status'       => $status,
                    'created_at'   => $now,
                ];
                $attModel->insert($row, false);
            }

            if ($status === 'Absent' && $prevStatus !== 'Absent') {
                $notifModel->insert([
                    'id'         => 'NOT' . time() . $index . random_int(10, 99),
                    'title'      => 'Absence Notice: ' . $row['student_name'],
                    'message'    => $row['student_name'] . ' was recorded absent for ' . $cls['subject'] . ' on ' . $today . '.',
                    'type'       => 'alert',
                    'date'       => 'Today',
                    'target'     => 'students',
                    'is_read'    => 0,
                    'created_at' => $now,
                ], false);
            }

            $saved[] = AttendanceRecordModel::formatRow($row);
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to save batch attendance.', 500);
        }
        $db->transCommit();

        return $this->ok(['records' => $saved], 201);
    }
}
