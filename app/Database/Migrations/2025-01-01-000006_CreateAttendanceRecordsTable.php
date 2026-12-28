<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAttendanceRecordsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'student_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'class_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'class_name' => ['type' => 'VARCHAR', 'constraint' => 180],
            'date' => ['type' => 'DATE'],
            'time' => ['type' => 'VARCHAR', 'constraint' => 30],
            'status' => ['type' => 'ENUM', 'constraint' => ['Present', 'Absent', 'Late'], 'default' => 'Present'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['student_id', 'date']);
        $this->forge->addKey('class_id');
        $this->forge->createTable('attendance_records', true);
    }

    public function down()
    {
        $this->forge->dropTable('attendance_records', true);
    }
}
