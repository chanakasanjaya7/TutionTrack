<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAssignmentSubmissionsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'assignment_id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'student_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'submitted_date' => ['type' => 'DATE'],
            'file_url' => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'answer_text' => ['type' => 'TEXT', 'null' => true],
            'status' => ['type' => 'ENUM', 'constraint' => ['Submitted', 'Graded'], 'default' => 'Submitted'],
            'score' => ['type' => 'DECIMAL', 'constraint' => '6,2', 'null' => true],
            'feedback' => ['type' => 'TEXT', 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['assignment_id', 'student_id']);
        $this->forge->createTable('assignment_submissions', true);
    }

    public function down()
    {
        $this->forge->dropTable('assignment_submissions', true);
    }
}
