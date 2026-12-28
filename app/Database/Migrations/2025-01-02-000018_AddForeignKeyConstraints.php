<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class AddForeignKeyConstraints extends Migration
{
    private function hasForeignKey(string $table, string $constraintName): bool
    {
        $prefixedTable = str_replace('`', '', $this->db->prefixTable($table));
        $query         = $this->db->query(
            'SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS
             WHERE CONSTRAINT_SCHEMA = DATABASE()
               AND TABLE_NAME = ?
               AND CONSTRAINT_NAME = ?
               AND CONSTRAINT_TYPE = ?',
            [$prefixedTable, $constraintName, 'FOREIGN KEY']
        );

        return $query->getNumRows() > 0;
    }

    private function addForeignKeyIfMissing(
        string $table,
        string $constraintName,
        string $column,
        string $refTable,
        string $refColumn,
        string $onDelete,
        string $onUpdate = 'CASCADE'
    ): void {
        if ($this->hasForeignKey($table, $constraintName)) {
            return;
        }

        $prefixedTable    = str_replace('`', '', $this->db->prefixTable($table));
        $prefixedRefTable = str_replace('`', '', $this->db->prefixTable($refTable));

        $this->db->query(
            "ALTER TABLE `{$prefixedTable}`
             ADD CONSTRAINT `{$constraintName}`
             FOREIGN KEY (`{$column}`) REFERENCES `{$prefixedRefTable}` (`{$refColumn}`)
             ON DELETE {$onDelete} ON UPDATE {$onUpdate}"
        );
    }

    private function dropForeignKeyIfExists(string $table, string $constraintName): void
    {
        if (! $this->hasForeignKey($table, $constraintName)) {
            return;
        }

        $prefixedTable = str_replace('`', '', $this->db->prefixTable($table));
        $this->db->query("ALTER TABLE `{$prefixedTable}` DROP FOREIGN KEY `{$constraintName}`");
    }

    public function up()
    {
        if ($this->db->DBDriver !== 'MySQLi') {
            return;
        }

        $teachersTable    = str_replace('`', '', $this->db->prefixTable('teachers'));
        $classesTable     = str_replace('`', '', $this->db->prefixTable('tuition_classes'));
        $remarksTable     = str_replace('`', '', $this->db->prefixTable('teacher_remarks'));
        $examsTable       = str_replace('`', '', $this->db->prefixTable('exam_marks'));
        $enrollmentsTable = str_replace('`', '', $this->db->prefixTable('enrollment_requests'));

        // Preserve existing rows while making optional/admin creator references nullable before attaching SET NULL FKs.
        $this->db->query("ALTER TABLE `{$remarksTable}` MODIFY COLUMN `teacher_id` VARCHAR(30) NULL");
        $this->db->query("ALTER TABLE `{$examsTable}` MODIFY COLUMN `teacher_id` VARCHAR(30) NULL");
        $this->db->query("ALTER TABLE `{$enrollmentsTable}` MODIFY COLUMN `selected_class_id` VARCHAR(30) NULL");

        $this->db->query(
            "UPDATE `{$remarksTable}`
             SET `teacher_id` = NULL
             WHERE `teacher_id` IS NOT NULL
               AND (`teacher_id` = '' OR `teacher_id` = 'ADMIN' OR `teacher_id` NOT IN (SELECT `id` FROM `{$teachersTable}`))"
        );
        $this->db->query(
            "UPDATE `{$examsTable}`
             SET `teacher_id` = NULL
             WHERE `teacher_id` IS NOT NULL
               AND (`teacher_id` = '' OR `teacher_id` = 'ADMIN' OR `teacher_id` NOT IN (SELECT `id` FROM `{$teachersTable}`))"
        );
        $this->db->query(
            "UPDATE `{$enrollmentsTable}`
             SET `selected_class_id` = NULL
             WHERE `selected_class_id` IS NOT NULL
               AND (`selected_class_id` = '' OR `selected_class_id` NOT IN (SELECT `id` FROM `{$classesTable}`))"
        );

        $this->addForeignKeyIfMissing('tuition_classes', 'fk_classes_teacher', 'teacher_id', 'teachers', 'id', 'RESTRICT', 'CASCADE');
        $this->addForeignKeyIfMissing('attendance_records', 'fk_attendance_student', 'student_id', 'students', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('attendance_records', 'fk_attendance_class', 'class_id', 'tuition_classes', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('fee_payments', 'fk_fees_student', 'student_id', 'students', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('teacher_remarks', 'fk_remarks_student', 'student_id', 'students', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('teacher_remarks', 'fk_remarks_teacher', 'teacher_id', 'teachers', 'id', 'SET NULL', 'CASCADE');
        $this->addForeignKeyIfMissing('exam_marks', 'fk_exams_student', 'student_id', 'students', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('exam_marks', 'fk_exams_teacher', 'teacher_id', 'teachers', 'id', 'SET NULL', 'CASCADE');
        $this->addForeignKeyIfMissing('enrollment_requests', 'fk_enroll_class', 'selected_class_id', 'tuition_classes', 'id', 'SET NULL', 'CASCADE');
        $this->addForeignKeyIfMissing('assignments', 'fk_assign_class', 'class_id', 'tuition_classes', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('assignments', 'fk_assign_teacher', 'teacher_id', 'teachers', 'id', 'RESTRICT', 'CASCADE');
        $this->addForeignKeyIfMissing('assignment_submissions', 'fk_sub_assignment', 'assignment_id', 'assignments', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('assignment_submissions', 'fk_sub_student', 'student_id', 'students', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('study_materials', 'fk_materials_class', 'class_id', 'tuition_classes', 'id', 'CASCADE', 'CASCADE');
        $this->addForeignKeyIfMissing('teacher_salaries', 'fk_salaries_teacher', 'teacher_id', 'teachers', 'id', 'RESTRICT', 'CASCADE');
    }

    public function down()
    {
        if ($this->db->DBDriver !== 'MySQLi') {
            return;
        }

        $this->dropForeignKeyIfExists('teacher_salaries', 'fk_salaries_teacher');
        $this->dropForeignKeyIfExists('study_materials', 'fk_materials_class');
        $this->dropForeignKeyIfExists('assignment_submissions', 'fk_sub_student');
        $this->dropForeignKeyIfExists('assignment_submissions', 'fk_sub_assignment');
        $this->dropForeignKeyIfExists('assignments', 'fk_assign_teacher');
        $this->dropForeignKeyIfExists('assignments', 'fk_assign_class');
        $this->dropForeignKeyIfExists('enrollment_requests', 'fk_enroll_class');
        $this->dropForeignKeyIfExists('exam_marks', 'fk_exams_teacher');
        $this->dropForeignKeyIfExists('exam_marks', 'fk_exams_student');
        $this->dropForeignKeyIfExists('teacher_remarks', 'fk_remarks_teacher');
        $this->dropForeignKeyIfExists('teacher_remarks', 'fk_remarks_student');
        $this->dropForeignKeyIfExists('fee_payments', 'fk_fees_student');
        $this->dropForeignKeyIfExists('attendance_records', 'fk_attendance_class');
        $this->dropForeignKeyIfExists('attendance_records', 'fk_attendance_student');
        $this->dropForeignKeyIfExists('tuition_classes', 'fk_classes_teacher');

        $remarksTable     = str_replace('`', '', $this->db->prefixTable('teacher_remarks'));
        $examsTable       = str_replace('`', '', $this->db->prefixTable('exam_marks'));
        $enrollmentsTable = str_replace('`', '', $this->db->prefixTable('enrollment_requests'));

        $this->db->query("UPDATE `{$remarksTable}` SET `teacher_id` = 'ADMIN' WHERE `teacher_id` IS NULL");
        $this->db->query("UPDATE `{$examsTable}` SET `teacher_id` = 'ADMIN' WHERE `teacher_id` IS NULL");
        $this->db->query("UPDATE `{$enrollmentsTable}` SET `selected_class_id` = '' WHERE `selected_class_id` IS NULL");

        $this->db->query("ALTER TABLE `{$remarksTable}` MODIFY COLUMN `teacher_id` VARCHAR(30) NOT NULL");
        $this->db->query("ALTER TABLE `{$examsTable}` MODIFY COLUMN `teacher_id` VARCHAR(30) NOT NULL");
        $this->db->query("ALTER TABLE `{$enrollmentsTable}` MODIFY COLUMN `selected_class_id` VARCHAR(30) NOT NULL");
    }
}
