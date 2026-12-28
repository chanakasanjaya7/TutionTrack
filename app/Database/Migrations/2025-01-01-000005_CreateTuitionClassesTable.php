<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateTuitionClassesTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'subject' => ['type' => 'VARCHAR', 'constraint' => 120],
            'teacher_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 120],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'stream' => ['type' => 'VARCHAR', 'constraint' => 100, 'null' => true],
            'day' => ['type' => 'ENUM', 'constraint' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']],
            'start_time' => ['type' => 'VARCHAR', 'constraint' => 30],
            'end_time' => ['type' => 'VARCHAR', 'constraint' => 30],
            'room' => ['type' => 'VARCHAR', 'constraint' => 100],
            'monthly_fee' => ['type' => 'DECIMAL', 'constraint' => '10,2', 'default' => 0],
            'status' => ['type' => 'ENUM', 'constraint' => ['Active', 'Canceled', 'Postponed'], 'default' => 'Active'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('teacher_id');
        $this->forge->createTable('tuition_classes', true);
    }

    public function down()
    {
        $this->forge->dropTable('tuition_classes', true);
    }
}
