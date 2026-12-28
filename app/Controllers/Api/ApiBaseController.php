<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\FeePaymentModel;
use App\Models\StudentModel;
use App\Models\TeacherModel;
use App\Models\TeacherSalaryModel;
use App\Models\TuitionClassModel;
use CodeIgniter\HTTP\ResponseInterface;
use Config\Database;

abstract class ApiBaseController extends BaseController
{
    /**
     * Server-side MIME allowlist mapped per permitted extension.
     *
     * @var array<string, list<string>>
     */
    private const ALLOWED_MIME_MAP = [
        'jpg'  => ['image/jpeg'],
        'jpeg' => ['image/jpeg'],
        'png'  => ['image/png'],
        'webp' => ['image/webp'],
        'pdf'  => ['application/pdf'],
        'txt'  => ['text/plain'],
        'doc'  => ['application/msword', 'application/vnd.ms-office'],
        'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'],
        'ppt'  => ['application/vnd.ms-powerpoint', 'application/vnd.ms-office'],
        'pptx' => ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/zip'],
        'zip'  => ['application/zip', 'application/x-zip-compressed'],
        'mp4'  => ['video/mp4'],
    ];

    protected function jsonInput(): array
    {
        $contentType = $this->request->getHeaderLine('Content-Type');
        if (stripos($contentType, 'application/json') !== false) {
            $decoded = $this->request->getJSON(true);
            return is_array($decoded) ? $decoded : [];
        }

        $post = $this->request->getPost();
        return is_array($post) ? $post : [];
    }

    protected function ok(array $data = [], int $status = 200): ResponseInterface
    {
        return $this->response->setStatusCode($status)->setJSON(array_merge($data, [
            'status'    => 'ok',
            'csrfToken' => csrf_hash(),
        ]));
    }

    protected function fail(string $message, int $status = 400, array $errors = []): ResponseInterface
    {
        $payload = [
            'status'    => 'error',
            'message'   => $message,
            'csrfToken' => csrf_hash(),
        ];
        if (! empty($errors)) {
            $payload['errors'] = $errors;
        }
        return $this->response->setStatusCode($status)->setJSON($payload);
    }

    protected function nextPrefixedId(string $table, string $prefix, int $padLength = 3): string
    {
        $db   = Database::connect();
        $rows = $db->table($table)
            ->select('id')
            ->like('id', $prefix, 'after')
            ->get()
            ->getResultArray();

        $maxSuffix = 0;
        $prefixLen = strlen($prefix);
        foreach ($rows as $row) {
            $idStr  = (string) ($row['id'] ?? '');
            $suffix = substr($idStr, $prefixLen);
            if ($suffix !== '' && ctype_digit($suffix)) {
                $num = (int) $suffix;
                if ($num > $maxSuffix) {
                    $maxSuffix = $num;
                }
            }
        }

        $nextNum = $maxSuffix + 1;
        $candidate = $prefix . str_pad((string) $nextNum, $padLength, '0', STR_PAD_LEFT);
        while ($db->table($table)->where('id', $candidate)->countAllResults() > 0) {
            $nextNum++;
            $candidate = $prefix . str_pad((string) $nextNum, $padLength, '0', STR_PAD_LEFT);
        }

        return $candidate;
    }

    protected function recalculateSalariesForMonth(string $month): array
    {
        $teacherModel = new TeacherModel();
        $studentModel = new StudentModel();
        $classModel   = new TuitionClassModel();
        $feeModel     = new FeePaymentModel();
        $salaryModel  = new TeacherSalaryModel();

        $teachers       = $teacherModel->findAll();
        $activeStudents = $studentModel->where('status', 'Active')->findAll();
        $activeClasses  = $classModel->where('status', 'Active')->findAll();
        $paidFees       = $feeModel->where('month', $month)->where('status', 'Paid')->findAll();

        // Sum paid amount per student for the target month
        $paidByStudent = [];
        foreach ($paidFees as $fee) {
            $sid                 = (string) $fee['student_id'];
            $paidByStudent[$sid] = ($paidByStudent[$sid] ?? 0.0) + (float) $fee['amount'];
        }

        // Precompute total matched class fees per student so multi-subject monthly fees split proportionally
        $studentClassFeeTotal = [];
        foreach ($activeStudents as $student) {
            $sid   = (string) $student['id'];
            $total = 0.0;
            foreach ($activeClasses as $cls) {
                if ($this->studentMatchesClass($student, $cls)) {
                    $total += (float) $cls['monthly_fee'];
                }
            }
            $studentClassFeeTotal[$sid] = $total;
        }

        $now = date('Y-m-d H:i:s');

        foreach ($teachers as $teacher) {
            $tid            = (string) $teacher['id'];
            $teacherClasses = array_values(array_filter(
                $activeClasses,
                static fn (array $c): bool => (string) $c['teacher_id'] === $tid
            ));

            $enrolledStudentIds = [];
            $collectedTotal     = 0.0;

            foreach ($activeStudents as $student) {
                $sid               = (string) $student['id'];
                $teacherFeeForStu  = 0.0;
                $matchesThisTeacher = false;

                foreach ($teacherClasses as $cls) {
                    if ($this->studentMatchesClass($student, $cls)) {
                        $matchesThisTeacher = true;
                        $teacherFeeForStu += (float) $cls['monthly_fee'];
                    }
                }

                if (! $matchesThisTeacher) {
                    continue;
                }

                $enrolledStudentIds[$sid] = true;

                $paidAmount = $paidByStudent[$sid] ?? 0.0;
                if ($paidAmount > 0) {
                    $allClassesFee = $studentClassFeeTotal[$sid] ?? 0.0;
                    if ($allClassesFee > 0 && $teacherFeeForStu > 0) {
                        $collectedTotal += $paidAmount * ($teacherFeeForStu / $allClassesFee);
                    } else {
                        $collectedTotal += $paidAmount;
                    }
                }
            }

            $collectedTotal      = round($collectedTotal, 2);
            $activeCount         = count($enrolledStudentIds);
            $instituteCommission = round($collectedTotal * 0.20, 2);
            $netPayout           = round($collectedTotal - $instituteCommission, 2);

            $existing = $salaryModel
                ->where('teacher_id', $tid)
                ->where('month', $month)
                ->first();

            if ($existing) {
                $salaryModel->update($existing['id'], [
                    'teacher_name'          => $teacher['name'],
                    'subject'               => $teacher['subject'],
                    'active_students_count' => $activeCount,
                    'total_collected'       => $collectedTotal,
                    'institute_commission'  => $instituteCommission,
                    'net_payout'            => $netPayout,
                ]);
            } elseif ($activeCount > 0 || $collectedTotal > 0) {
                $newSalId = $this->nextPrefixedId('teacher_salaries', 'SAL', 3);
                $salaryModel->insert([
                    'id'                    => $newSalId,
                    'teacher_id'            => $tid,
                    'teacher_name'          => $teacher['name'],
                    'subject'               => $teacher['subject'],
                    'month'                 => $month,
                    'active_students_count' => $activeCount,
                    'total_collected'       => $collectedTotal,
                    'institute_commission'  => $instituteCommission,
                    'net_payout'            => $netPayout,
                    'status'                => 'Pending',
                    'payout_date'           => null,
                    'created_at'            => $now,
                ], false);
            }
        }

        return $salaryModel->getAllFormatted();
    }

    protected function storeUploadedFile(string $fieldName, string $subDir, array $allowedExtensions, int $maxKb = 5120): ?string
    {
        if (! preg_match('/^[a-z0-9_-]+$/i', $subDir)) {
            throw new \RuntimeException('Invalid upload target directory.');
        }

        $file = $this->request->getFile($fieldName);
        if (! $file || $file->getError() === UPLOAD_ERR_NO_FILE) {
            return null;
        }

        if (! $file->isValid() || $file->hasMoved()) {
            throw new \RuntimeException($file->getErrorString() ?: 'Invalid file upload.');
        }

        $clientName = (string) $file->getClientName();
        $clientExt  = strtolower((string) pathinfo($clientName, PATHINFO_EXTENSION));
        $allowed    = array_map('strtolower', $allowedExtensions);

        if ($clientExt === '' || ! in_array($clientExt, $allowed, true)) {
            throw new \RuntimeException('Unsupported file type.');
        }

        if (preg_match('/\.(php|phtml|php3|php4|php5|php7|phar|cgi|pl|py|sh|exe|bat|cmd|js|html?|svg)\./i', $clientName)) {
            throw new \RuntimeException('Disallowed filename format.');
        }

        $sizeBytes = (int) $file->getSize();
        if ($sizeBytes <= 0 || $sizeBytes > ($maxKb * 1024)) {
            throw new \RuntimeException('Uploaded file exceeds maximum allowed size (' . $maxKb . ' KB).');
        }

        $detectedMime  = strtolower((string) $file->getMimeType());
        $expectedMimes = self::ALLOWED_MIME_MAP[$clientExt] ?? [];
        if ($detectedMime === '' || ! in_array($detectedMime, $expectedMimes, true)) {
            throw new \RuntimeException('File content MIME type does not match allowed type (' . $detectedMime . ').');
        }

        if (in_array($clientExt, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            $imageInfo = @getimagesize($file->getTempName());
            if ($imageInfo === false) {
                throw new \RuntimeException('Uploaded file is not a valid image.');
            }
        }

        $targetDir = rtrim(FCPATH . 'uploads/' . trim($subDir, '/'), '/');
        if (! is_dir($targetDir)) {
            mkdir($targetDir, 0755, true);
        }

        $newName = $file->getRandomName();
        $file->move($targetDir, $newName);

        return 'uploads/' . trim($subDir, '/') . '/' . $newName;
    }

    protected function validateSafeHttpUrl(?string $url): ?string
    {
        if ($url === null) {
            return null;
        }

        $trimmed = trim($url);
        if ($trimmed === '' || $trimmed === '#') {
            return null;
        }

        if (! filter_var($trimmed, FILTER_VALIDATE_URL)) {
            return null;
        }

        $scheme = strtolower((string) parse_url($trimmed, PHP_URL_SCHEME));
        return in_array($scheme, ['http', 'https'], true) ? $trimmed : null;
    }

    protected function getTeacherClasses(string $teacherId): array
    {
        $classModel = new TuitionClassModel();
        return $classModel->where('teacher_id', $teacherId)->findAll();
    }

    protected function getTeacherClassIds(string $teacherId): array
    {
        return array_column($this->getTeacherClasses($teacherId), 'id');
    }

    protected function teacherCanAccessClass(string $teacherId, string $classId): bool
    {
        $classModel = new TuitionClassModel();
        $cls        = $classModel->find($classId);
        return $cls !== null && (string) $cls['teacher_id'] === $teacherId;
    }

    protected function studentMatchesClass(array $studentRow, array $classRow): bool
    {
        if (strcasecmp(trim((string) ($studentRow['grade'] ?? '')), trim((string) ($classRow['grade'] ?? ''))) !== 0) {
            return false;
        }

        $subjects = json_decode((string) ($studentRow['subjects_json'] ?? '[]'), true);
        if (! is_array($subjects) || empty($subjects)) {
            return false;
        }

        $classSubject = $this->normalizeSubjectName((string) ($classRow['subject'] ?? ''));
        foreach ($subjects as $subject) {
            if ($this->normalizeSubjectName((string) $subject) === $classSubject) {
                return true;
            }
        }

        return false;
    }

    protected function studentMatchesAnyClass(array $studentRow, array $classes): bool
    {
        foreach ($classes as $classRow) {
            if ($this->studentMatchesClass($studentRow, $classRow)) {
                return true;
            }
        }

        return false;
    }

    protected function teacherCanAccessStudent(string $teacherId, array $studentRow): bool
    {
        $classes = $this->getTeacherClasses($teacherId);
        return $this->studentMatchesAnyClass($studentRow, $classes);
    }

    protected function normalizeSubjectName(string $subject): string
    {
        $normalized = strtolower(trim($subject));

        return match ($normalized) {
            'ict', 'information technology (ict)' => 'ict',
            'sinhala', 'sinhala language', 'sinhala language & literature' => 'sinhala',
            'commerce', 'commerce & accounting' => 'commerce',
            default => $normalized,
        };
    }
}
