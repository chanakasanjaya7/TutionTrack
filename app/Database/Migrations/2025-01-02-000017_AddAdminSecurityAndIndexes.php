<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class AddAdminSecurityAndIndexes extends Migration
{
    private function hasIndex(string $table, string $indexName): bool
    {
        $prefixedTable = $this->db->prefixTable($table);
        if ($this->db->DBDriver === 'MySQLi') {
            $query = $this->db->query(
                'SHOW INDEX FROM `' . str_replace('`', '', $prefixedTable) . '` WHERE Key_name = ?',
                [$indexName]
            );
            return $query->getNumRows() > 0;
        }

        $indexes = $this->db->getIndexData($table);
        return isset($indexes[$indexName]);
    }

    private function createIndexIfMissing(string $table, string $indexName, array $columns): void
    {
        if ($this->hasIndex($table, $indexName)) {
            return;
        }

        $prefixedTable = str_replace('`', '', $this->db->prefixTable($table));
        $cols          = implode(', ', array_map(static fn (string $c): string => '`' . $c . '`', $columns));
        $this->db->query("CREATE INDEX `{$indexName}` ON `{$prefixedTable}` ({$cols})");
    }

    private function dropIndexIfExists(string $table, string $indexName): void
    {
        if (! $this->hasIndex($table, $indexName)) {
            return;
        }

        $prefixedTable = str_replace('`', '', $this->db->prefixTable($table));
        $this->db->query("DROP INDEX `{$indexName}` ON `{$prefixedTable}`");
    }

    public function up()
    {
        if (! $this->db->fieldExists('must_change_password', 'admins')) {
            $this->forge->addColumn('admins', [
                'must_change_password' => [
                    'type'       => 'TINYINT',
                    'constraint' => 1,
                    'default'    => 0,
                    'null'       => false,
                    'after'      => 'password_hash',
                ],
            ]);
        }

        $this->createIndexIfMissing('teachers', 'idx_teachers_phone', ['phone']);
        $this->createIndexIfMissing('students', 'idx_students_phone', ['student_phone']);
        $this->createIndexIfMissing('students', 'idx_students_email', ['email']);
        $this->createIndexIfMissing('tuition_classes', 'idx_classes_grade_status', ['grade', 'status']);
        $this->createIndexIfMissing('attendance_records', 'idx_attendance_date_status', ['date', 'status']);
        $this->createIndexIfMissing('fee_payments', 'idx_fee_student_month', ['student_id', 'month']);
        $this->createIndexIfMissing('fee_payments', 'idx_fee_status', ['status']);
        $this->createIndexIfMissing('teacher_remarks', 'idx_remark_teacher', ['teacher_id']);
        $this->createIndexIfMissing('exam_marks', 'idx_exam_teacher', ['teacher_id']);
        $this->createIndexIfMissing('enrollment_requests', 'idx_enroll_class', ['selected_class_id']);
        $this->createIndexIfMissing('assignments', 'idx_assign_teacher', ['teacher_id']);
        $this->createIndexIfMissing('assignment_submissions', 'idx_sub_student', ['student_id']);
        $this->createIndexIfMissing('teacher_salaries', 'idx_sal_teacher_month', ['teacher_id', 'month']);
    }

    public function down()
    {
        $this->dropIndexIfExists('teacher_salaries', 'idx_sal_teacher_month');
        $this->dropIndexIfExists('assignment_submissions', 'idx_sub_student');
        $this->dropIndexIfExists('assignments', 'idx_assign_teacher');
        $this->dropIndexIfExists('enrollment_requests', 'idx_enroll_class');
        $this->dropIndexIfExists('exam_marks', 'idx_exam_teacher');
        $this->dropIndexIfExists('teacher_remarks', 'idx_remark_teacher');
        $this->dropIndexIfExists('fee_payments', 'idx_fee_status');
        $this->dropIndexIfExists('fee_payments', 'idx_fee_student_month');
        $this->dropIndexIfExists('attendance_records', 'idx_attendance_date_status');
        $this->dropIndexIfExists('tuition_classes', 'idx_classes_grade_status');
        $this->dropIndexIfExists('students', 'idx_students_email');
        $this->dropIndexIfExists('students', 'idx_students_phone');
        $this->dropIndexIfExists('teachers', 'idx_teachers_phone');

        if ($this->db->fieldExists('must_change_password', 'admins')) {
            $this->forge->dropColumn('admins', 'must_change_password');
        }
    }
}
