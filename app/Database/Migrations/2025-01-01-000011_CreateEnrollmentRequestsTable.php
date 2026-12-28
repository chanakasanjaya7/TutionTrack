<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateEnrollmentRequestsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'dob' => ['type' => 'DATE'],
            'gender' => ['type' => 'ENUM', 'constraint' => ['Male', 'Female', 'Other'], 'default' => 'Male'],
            'address' => ['type' => 'VARCHAR', 'constraint' => 255],
            'student_phone' => ['type' => 'VARCHAR', 'constraint' => 40],
            'guardian_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'guardian_phone' => ['type' => 'VARCHAR', 'constraint' => 40],
            'email' => ['type' => 'VARCHAR', 'constraint' => 150],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'selected_class_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'selected_class_name' => ['type' => 'VARCHAR', 'constraint' => 180],
            'date' => ['type' => 'DATE'],
            'status' => ['type' => 'ENUM', 'constraint' => ['Pending', 'Approved', 'Rejected'], 'default' => 'Pending'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('status');
        $this->forge->createTable('enrollment_requests', true);
    }

    public function down()
    {
        $this->forge->dropTable('enrollment_requests', true);
    }
}
