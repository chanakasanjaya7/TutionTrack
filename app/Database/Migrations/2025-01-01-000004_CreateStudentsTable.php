<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateStudentsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'first_name' => ['type' => 'VARCHAR', 'constraint' => 100],
            'last_name' => ['type' => 'VARCHAR', 'constraint' => 100],
            'dob' => ['type' => 'DATE'],
            'gender' => ['type' => 'ENUM', 'constraint' => ['Male', 'Female', 'Other'], 'default' => 'Male'],
            'address' => ['type' => 'VARCHAR', 'constraint' => 255],
            'student_phone' => ['type' => 'VARCHAR', 'constraint' => 40],
            'guardian_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'guardian_phone' => ['type' => 'VARCHAR', 'constraint' => 40],
            'email' => ['type' => 'VARCHAR', 'constraint' => 150],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'stream' => ['type' => 'VARCHAR', 'constraint' => 100, 'null' => true],
            'subjects_json' => ['type' => 'TEXT'],
            'enrolled_date' => ['type' => 'DATE'],
            'photo_url' => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'status' => ['type' => 'ENUM', 'constraint' => ['Active', 'Inactive'], 'default' => 'Active'],
            'monthly_fee' => ['type' => 'DECIMAL', 'constraint' => '10,2', 'default' => 0],
            'barcode' => ['type' => 'VARCHAR', 'constraint' => 50, 'unique' => true],
            'password_hash' => ['type' => 'VARCHAR', 'constraint' => 255],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('grade');
        $this->forge->createTable('students', true);
    }

    public function down()
    {
        $this->forge->dropTable('students', true);
    }
}
