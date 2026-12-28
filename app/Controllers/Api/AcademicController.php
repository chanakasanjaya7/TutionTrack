<?php

namespace App\Controllers\Api;

use App\Models\AssignmentModel;
use App\Models\AssignmentSubmissionModel;
use App\Models\ExamMarkModel;
use App\Models\NotificationModel;
use App\Models\StudentModel;
use App\Models\StudyMaterialModel;
use App\Models\TeacherModel;
use App\Models\TeacherRemarkModel;
use App\Models\TuitionClassModel;
use Config\Database;

class AcademicController extends ApiBaseController
{
    public function createRemark()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $input   = $this->jsonInput();
        $model   = new TeacherRemarkModel();

        $studentId = trim((string) ($input['studentId'] ?? ''));
        $remark    = trim((string) ($input['remark'] ?? ''));
        $subject   = trim((string) ($input['subject'] ?? 'General Progress'));
        $category  = trim((string) ($input['category'] ?? 'Academic'));

        if ($studentId === '' || $remark === '') {
            return $this->fail('Student ID and remark text are required.', 422);
        }
        if (! in_array($category, ['Academic', 'Behavior', 'Attendance', 'Reminder'], true)) {
            return $this->fail('Invalid remark category.', 422);
        }

        $studentModel = new StudentModel();
        $student      = $studentModel->find($studentId);
        if (! $student) {
            return $this->fail('Student not found.', 404);
        }

        if ($role === 'teacher' && ! $this->teacherCanAccessStudent($userId, $student)) {
            return $this->fail('You can only add remarks for students assigned to your classes.', 403);
        }

        $teacherId   = null;
        $teacherName = (string) $session->get('user_name');
        if ($role === 'teacher') {
            $teacherId = $userId;
        } else {
            $requestedTeacherId = trim((string) ($input['teacherId'] ?? ''));
            if ($requestedTeacherId !== '' && strtoupper($requestedTeacherId) !== 'ADMIN') {
                $teacherRow = (new TeacherModel())->find($requestedTeacherId);
                if ($teacherRow) {
                    $teacherId   = (string) $teacherRow['id'];
                    $teacherName = (string) $teacherRow['name'];
                }
            }
            if (! empty($input['teacherName'])) {
                $teacherName = trim((string) $input['teacherName']);
            } elseif ($teacherId === null) {
                $teacherName = 'Academic Directorate';
            }
        }

        $now = date('Y-m-d H:i:s');
        $row = [
            'id'           => 'REM' . time() . random_int(10, 99),
            'student_id'   => $studentId,
            'student_name' => $student['first_name'] . ' ' . $student['last_name'],
            'teacher_id'   => $teacherId,
            'teacher_name' => $teacherName,
            'subject'      => $subject !== '' ? $subject : 'General Progress',
            'remark'       => $remark,
            'category'     => $category,
            'date'         => date('Y-m-d'),
            'created_at'   => $now,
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
            'title'      => 'Teacher Remark: ' . $row['teacher_name'] . ' (' . $row['subject'] . ')',
            'message'    => 'New note for ' . $row['student_name'] . ': "' . $row['remark'] . '"',
            'type'       => 'info',
            'date'       => 'Today',
            'target'     => 'students',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to save remark.', 500);
        }
        $db->transCommit();

        return $this->ok(['remark' => TeacherRemarkModel::formatRow($row)], 201);
    }

    public function deleteRemark(string $id)
    {
        $session  = session();
        $role     = (string) $session->get('user_role');
        $userId   = (string) $session->get('user_id');
        $model    = new TeacherRemarkModel();
        $existing = $model->find($id);

        if (! $existing) {
            return $this->fail('Remark not found.', 404);
        }

        if ($role === 'teacher' && (string) $existing['teacher_id'] !== $userId) {
            return $this->fail('You can only delete remarks that you created.', 403);
        }

        $db = Database::connect();
        $db->transBegin();
        $model->delete($id);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to delete remark.', 500);
        }
        $db->transCommit();

        return $this->ok(['deletedId' => $id]);
    }

    public function createExamMark()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $input   = $this->jsonInput();
        $model   = new ExamMarkModel();

        $studentId = trim((string) ($input['studentId'] ?? ''));
        $subject   = trim((string) ($input['subject'] ?? ''));
        $examName  = trim((string) ($input['examName'] ?? ''));
        $marks     = (float) ($input['marks'] ?? -1);
        $maxMarks  = (float) ($input['maxMarks'] ?? 100);

        if ($studentId === '' || $examName === '' || $subject === '') {
            return $this->fail('Student ID, subject, and exam name are required.', 422);
        }

        if ($maxMarks <= 0 || $marks < 0 || $marks > $maxMarks) {
            return $this->fail('Marks must be between 0 and maxMarks (' . $maxMarks . ').', 422);
        }

        $studentModel = new StudentModel();
        $student      = $studentModel->find($studentId);
        if (! $student) {
            return $this->fail('Student not found.', 404);
        }

        if ($role === 'teacher' && ! $this->teacherCanAccessStudent($userId, $student)) {
            return $this->fail('You can only enter exam marks for students assigned to your classes.', 403);
        }

        $gradeLetter = strtoupper(trim((string) ($input['gradeLetter'] ?? '')));
        if (! in_array($gradeLetter, ['A', 'B', 'C', 'S', 'W'], true)) {
            $pct = ($marks / $maxMarks) * 100;
            if ($pct >= 75) {
                $gradeLetter = 'A';
            } elseif ($pct >= 65) {
                $gradeLetter = 'B';
            } elseif ($pct >= 50) {
                $gradeLetter = 'C';
            } elseif ($pct >= 35) {
                $gradeLetter = 'S';
            } else {
                $gradeLetter = 'W';
            }
        }

        $teacherId   = null;
        $teacherName = (string) $session->get('user_name');
        if ($role === 'teacher') {
            $teacherId = $userId;
        } else {
            $requestedTeacherId = trim((string) ($input['teacherId'] ?? ''));
            if ($requestedTeacherId !== '' && strtoupper($requestedTeacherId) !== 'ADMIN') {
                $teacherRow = (new TeacherModel())->find($requestedTeacherId);
                if ($teacherRow) {
                    $teacherId   = (string) $teacherRow['id'];
                    $teacherName = (string) $teacherRow['name'];
                }
            }
            if (! empty($input['teacherName'])) {
                $teacherName = trim((string) $input['teacherName']);
            }
        }

        $now = date('Y-m-d H:i:s');
        $row = [
            'id'           => 'EXM' . time() . random_int(10, 99),
            'student_id'   => $studentId,
            'student_name' => $student['first_name'] . ' ' . $student['last_name'],
            'grade'        => $student['grade'],
            'subject'      => $subject,
            'exam_name'    => $examName,
            'marks'        => $marks,
            'max_marks'    => $maxMarks,
            'grade_letter' => $gradeLetter,
            'teacher_id'   => $teacherId,
            'teacher_name' => $teacherName,
            'date'         => date('Y-m-d'),
            'created_at'   => $now,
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
            'title'      => 'Exam Results Published: ' . $row['subject'] . ' (' . $row['exam_name'] . ')',
            'message'    => $row['student_name'] . ' scored ' . $row['marks'] . '/' . $row['max_marks'] . ' (Grade: ' . $row['grade_letter'] . ').',
            'type'       => 'success',
            'date'       => 'Today',
            'target'     => 'students',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to publish exam marks.', 500);
        }
        $db->transCommit();

        return $this->ok(['examMark' => ExamMarkModel::formatRow($row)], 201);
    }

    public function deleteExamMark(string $id)
    {
        $session  = session();
        $role     = (string) $session->get('user_role');
        $userId   = (string) $session->get('user_id');
        $model    = new ExamMarkModel();
        $existing = $model->find($id);

        if (! $existing) {
            return $this->fail('Exam mark not found.', 404);
        }

        if ($role === 'teacher' && (string) $existing['teacher_id'] !== $userId) {
            return $this->fail('You can only delete exam marks that you created.', 403);
        }

        $db = Database::connect();
        $db->transBegin();
        $model->delete($id);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to delete exam mark.', 500);
        }
        $db->transCommit();

        return $this->ok(['deletedId' => $id]);
    }

    public function createAssignment()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $input   = $this->jsonInput();
        $model   = new AssignmentModel();

        $classId  = trim((string) ($input['classId'] ?? ''));
        $title    = trim((string) ($input['title'] ?? ''));
        $dueDate  = trim((string) ($input['dueDate'] ?? date('Y-m-d')));
        $maxScore = (int) ($input['maxScore'] ?? 100);

        if ($title === '' || $classId === '') {
            return $this->fail('Assignment title and class ID are required.', 422);
        }
        if ($maxScore <= 0) {
            return $this->fail('Maximum score must be greater than zero.', 422);
        }
        if (! preg_match('/^\d{4}-\d{2}-\d{2}$/', $dueDate)) {
            return $this->fail('Due date must be formatted as YYYY-MM-DD.', 422);
        }

        $classModel = new TuitionClassModel();
        $cls        = $classModel->find($classId);
        if (! $cls) {
            return $this->fail('Class not found.', 404);
        }

        if ($role === 'teacher' && (string) $cls['teacher_id'] !== $userId) {
            return $this->fail('You can only create assignments for your own classes.', 403);
        }

        $now = date('Y-m-d H:i:s');
        $row = [
            'id'                => 'ASN' . time() . random_int(10, 99),
            'class_id'          => $classId,
            'class_name'        => $cls['subject'] . ' - ' . $cls['teacher_name'],
            'teacher_id'        => $role === 'teacher' ? $userId : (string) $cls['teacher_id'],
            'teacher_name'      => $role === 'teacher' ? (string) $session->get('user_name') : (string) $cls['teacher_name'],
            'title'             => $title,
            'description'       => trim((string) ($input['description'] ?? '')),
            'due_date'          => $dueDate,
            'max_score'         => $maxScore,
            'submissions_count' => 0,
            'created_at'        => $now,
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
            'title'      => 'New Assignment: ' . $row['title'],
            'message'    => 'Assigned for ' . $row['class_name'] . '. Due date: ' . $row['due_date'],
            'type'       => 'info',
            'date'       => 'Today',
            'target'     => 'students',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to create assignment.', 500);
        }
        $db->transCommit();

        return $this->ok(['assignment' => AssignmentModel::formatRow($row)], 201);
    }

    public function submitAssignment()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');

        $input     = $this->jsonInput();
        $studentId = $role === 'student' ? $userId : trim((string) ($input['studentId'] ?? ''));

        $studentModel = new StudentModel();
        $student      = $studentModel->find($studentId);
        if (! $student) {
            return $this->fail('Student not found.', 404);
        }

        $subModel    = new AssignmentSubmissionModel();
        $assignModel = new AssignmentModel();
        $assignId    = trim((string) ($input['assignmentId'] ?? ''));
        $assignment  = $assignModel->find($assignId);

        if (! $assignment) {
            return $this->fail('Assignment not found.', 404);
        }

        if ($role === 'student') {
            $classModel = new TuitionClassModel();
            $cls        = $classModel->find($assignment['class_id']);
            if (! $cls || ! $this->studentMatchesClass($student, $cls)) {
                return $this->fail('You are not enrolled in the class for this assignment.', 403);
            }
        }

        $existingSub = $subModel
            ->where('assignment_id', $assignId)
            ->where('student_id', $studentId)
            ->first();

        if ($existingSub && (string) $existingSub['status'] === 'Graded') {
            return $this->fail('This assignment has already been graded and cannot be resubmitted.', 409);
        }

        $fileUrl = null;
        try {
            $uploaded = $this->storeUploadedFile('file', 'submissions', ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'zip'], 10240);
            if ($uploaded) {
                $fileUrl = $uploaded;
            } elseif (! empty($input['fileUrl'])) {
                $fileUrl = $this->validateSafeHttpUrl((string) $input['fileUrl']);
            }
        } catch (\RuntimeException $e) {
            return $this->fail($e->getMessage(), 422);
        }

        $answerText = trim((string) ($input['answerText'] ?? ''));
        if ($answerText === '' && $fileUrl === null) {
            return $this->fail('Please provide a written answer or attach a submission file.', 422);
        }

        $db = Database::connect();
        $db->transBegin();

        if ($existingSub) {
            $updateData = [
                'submitted_date' => date('Y-m-d'),
                'answer_text'    => $answerText !== '' ? $answerText : $existingSub['answer_text'],
                'file_url'       => $fileUrl ?? $existingSub['file_url'],
            ];
            $subModel->update($existingSub['id'], $updateData);
            $savedSub   = $subModel->find($existingSub['id']);
            $statusCode = 200;
        } else {
            $now      = date('Y-m-d H:i:s');
            $savedSub = [
                'id'             => 'SUB' . time() . random_int(10, 99),
                'assignment_id'  => $assignId,
                'student_id'     => $studentId,
                'student_name'   => $student['first_name'] . ' ' . $student['last_name'],
                'submitted_date' => date('Y-m-d'),
                'file_url'       => $fileUrl,
                'answer_text'    => $answerText,
                'status'         => 'Submitted',
                'score'          => null,
                'feedback'       => null,
                'created_at'     => $now,
            ];

            if (! $subModel->insert($savedSub, false)) {
                $db->transRollback();
                return $this->fail('Validation failed.', 422, $subModel->errors());
            }

            $totalCount = $subModel->where('assignment_id', $assignId)->countAllResults();
            $assignModel->update($assignId, [
                'submissions_count' => max($totalCount, (int) $assignment['submissions_count'] + 1),
            ]);
            $statusCode = 201;
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to submit assignment.', 500);
        }
        $db->transCommit();

        return $this->ok(['submission' => AssignmentSubmissionModel::formatRow($savedSub)], $statusCode);
    }

    public function gradeSubmission(string $subId)
    {
        $session     = session();
        $role        = (string) $session->get('user_role');
        $userId      = (string) $session->get('user_id');
        $subModel    = new AssignmentSubmissionModel();
        $assignModel = new AssignmentModel();
        $existing    = $subModel->find($subId);

        if (! $existing) {
            return $this->fail('Submission not found.', 404);
        }

        $assignment = $assignModel->find($existing['assignment_id']);
        if (! $assignment) {
            return $this->fail('Parent assignment not found.', 404);
        }

        if ($role === 'teacher') {
            if ((string) $assignment['teacher_id'] !== $userId && ! $this->teacherCanAccessClass($userId, (string) $assignment['class_id'])) {
                return $this->fail('You can only grade submissions for your own assignments.', 403);
            }
        }

        $input    = $this->jsonInput();
        $score    = isset($input['score']) ? (float) $input['score'] : -1.0;
        $maxScore = (float) ($assignment['max_score'] ?? 100);
        if ($score < 0 || $score > $maxScore) {
            return $this->fail('Score must be between 0 and ' . $maxScore . '.', 422);
        }
        $feedback = trim((string) ($input['feedback'] ?? ''));

        $db = Database::connect();
        $db->transBegin();

        $subModel->update($subId, [
            'score'    => $score,
            'feedback' => $feedback,
            'status'   => 'Graded',
        ]);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to grade submission.', 500);
        }
        $db->transCommit();

        return $this->ok(['submission' => AssignmentSubmissionModel::formatRow($subModel->find($subId))]);
    }

    public function uploadMaterial()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $input   = $this->jsonInput();
        $model   = new StudyMaterialModel();

        $classId  = trim((string) ($input['classId'] ?? ''));
        $title    = trim((string) ($input['title'] ?? ''));
        $fileType = trim((string) ($input['fileType'] ?? 'PDF'));

        if ($title === '' || $classId === '') {
            return $this->fail('Material title and class ID are required.', 422);
        }
        if (! in_array($fileType, ['PDF', 'Video', 'Notes', 'Past Paper'], true)) {
            return $this->fail('Invalid study material file type.', 422);
        }

        $classModel = new TuitionClassModel();
        $cls        = $classModel->find($classId);
        if (! $cls) {
            return $this->fail('Class not found.', 404);
        }

        if ($role === 'teacher' && (string) $cls['teacher_id'] !== $userId) {
            return $this->fail('You can only upload study materials for your own classes.', 403);
        }

        $fileUrl = '#';
        try {
            $uploaded = $this->storeUploadedFile('file', 'materials', ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'mp4', 'zip', 'txt'], 20480);
            if ($uploaded) {
                $fileUrl = $uploaded;
            } elseif (! empty($input['fileUrl'])) {
                $validatedUrl = $this->validateSafeHttpUrl((string) $input['fileUrl']);
                if (! $validatedUrl && trim((string) $input['fileUrl']) !== '#') {
                    return $this->fail('Invalid external material URL.', 422);
                }
                $fileUrl = $validatedUrl ?? '#';
            }
        } catch (\RuntimeException $e) {
            return $this->fail($e->getMessage(), 422);
        }

        $now = date('Y-m-d H:i:s');
        $row = [
            'id'           => 'MAT' . time() . random_int(10, 99),
            'class_id'     => $classId,
            'class_name'   => $cls['subject'] . ' - ' . $cls['teacher_name'],
            'teacher_name' => $role === 'teacher' ? (string) $session->get('user_name') : trim((string) ($input['teacherName'] ?? $cls['teacher_name'])),
            'title'        => $title,
            'file_type'    => $fileType,
            'file_url'     => $fileUrl,
            'upload_date'  => date('Y-m-d'),
            'created_at'   => $now,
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
            'title'      => 'Study Material Uploaded: ' . $row['title'],
            'message'    => 'New resource uploaded for ' . $row['class_name'] . '.',
            'type'       => 'success',
            'date'       => 'Today',
            'target'     => 'students',
            'is_read'    => 0,
            'created_at' => $now,
        ], false);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to upload study material.', 500);
        }
        $db->transCommit();

        return $this->ok(['material' => StudyMaterialModel::formatRow($row)], 201);
    }

    public function downloadMaterial(string $id)
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');

        $model = new StudyMaterialModel();
        $mat   = $model->find($id);
        if (! $mat) {
            return $this->fail('Material not found.', 404);
        }

        if ($role === 'teacher' && ! $this->teacherCanAccessClass($userId, (string) $mat['class_id'])) {
            return $this->fail('Access denied.', 403);
        }

        if ($role === 'student') {
            $studentModel = new StudentModel();
            $classModel   = new TuitionClassModel();
            $student      = $studentModel->find($userId);
            $cls          = $classModel->find($mat['class_id']);
            if (! $student || ! $cls || ! $this->studentMatchesClass($student, $cls)) {
                return $this->fail('Access denied.', 403);
            }
        }

        return $this->serveUploadedResource((string) $mat['file_url'], (string) $mat['title']);
    }

    public function downloadSubmission(string $id)
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $userId  = (string) $session->get('user_id');
        $model   = new AssignmentSubmissionModel();
        $sub     = $model->find($id);
        if (! $sub) {
            return $this->fail('Submission not found.', 404);
        }

        if ($role === 'student' && $userId !== (string) $sub['student_id']) {
            return $this->fail('Access denied.', 403);
        }

        if ($role === 'teacher') {
            $assignModel = new AssignmentModel();
            $assignment  = $assignModel->find($sub['assignment_id']);
            if (! $assignment || ((string) $assignment['teacher_id'] !== $userId && ! $this->teacherCanAccessClass($userId, (string) $assignment['class_id']))) {
                return $this->fail('Access denied.', 403);
            }
        }

        return $this->serveUploadedResource((string) $sub['file_url'], 'submission-' . $id);
    }

    private function serveUploadedResource(string $relativePath, string $downloadName)
    {
        if ($relativePath === '' || $relativePath === '#') {
            return $this->fail('No file attached to this record.', 404);
        }

        $uploadsRoot = realpath(FCPATH . 'uploads');
        $resolved    = realpath(FCPATH . ltrim($relativePath, '/'));

        if (! $uploadsRoot || ! $resolved || ! str_starts_with($resolved, $uploadsRoot . DIRECTORY_SEPARATOR) || ! is_file($resolved)) {
            return $this->fail('Requested file could not be found.', 404);
        }

        return $this->response->download($resolved, null)->setFileName(basename($downloadName));
    }
}
