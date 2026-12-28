<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAssignmentsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'class_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'class_name' => ['type' => 'VARCHAR', 'constraint' => 180],
            'teacher_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'title' => ['type' => 'VARCHAR', 'constraint' => 200],
            'description' => ['type' => 'TEXT'],
            'due_date' => ['type' => 'DATE'],
            'max_score' => ['type' => 'INT', 'constraint' => 11, 'default' => 100],
            'submissions_count' => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('class_id');
        $this->forge->createTable('assignments', true);
    }

    public function down()
    {
        $this->forge->dropTable('assignments', true);
    }
}
