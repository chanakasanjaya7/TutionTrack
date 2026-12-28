<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateExamMarksTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'student_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'subject' => ['type' => 'VARCHAR', 'constraint' => 120],
            'exam_name' => ['type' => 'VARCHAR', 'constraint' => 160],
            'marks' => ['type' => 'DECIMAL', 'constraint' => '6,2'],
            'max_marks' => ['type' => 'DECIMAL', 'constraint' => '6,2', 'default' => 100],
            'grade_letter' => ['type' => 'ENUM', 'constraint' => ['A', 'B', 'C', 'S', 'W']],
            'teacher_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'date' => ['type' => 'DATE'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('student_id');
        $this->forge->createTable('exam_marks', true);
    }

    public function down()
    {
        $this->forge->dropTable('exam_marks', true);
    }
}
