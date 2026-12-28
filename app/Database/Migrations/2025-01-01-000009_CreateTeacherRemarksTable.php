<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateTeacherRemarksTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'student_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'teacher_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'subject' => ['type' => 'VARCHAR', 'constraint' => 120],
            'remark' => ['type' => 'TEXT'],
            'category' => ['type' => 'ENUM', 'constraint' => ['Academic', 'Behavior', 'Attendance', 'Reminder'], 'default' => 'Academic'],
            'date' => ['type' => 'DATE'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('student_id');
        $this->forge->createTable('teacher_remarks', true);
    }

    public function down()
    {
        $this->forge->dropTable('teacher_remarks', true);
    }
}
