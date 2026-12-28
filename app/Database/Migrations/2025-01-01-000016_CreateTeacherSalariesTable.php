<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateTeacherSalariesTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'teacher_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'subject' => ['type' => 'VARCHAR', 'constraint' => 120],
            'month' => ['type' => 'VARCHAR', 'constraint' => 60],
            'active_students_count' => ['type' => 'INT', 'constraint' => 11, 'default' => 0],
            'total_collected' => ['type' => 'DECIMAL', 'constraint' => '12,2', 'default' => 0],
            'institute_commission' => ['type' => 'DECIMAL', 'constraint' => '12,2', 'default' => 0],
            'net_payout' => ['type' => 'DECIMAL', 'constraint' => '12,2', 'default' => 0],
            'status' => ['type' => 'ENUM', 'constraint' => ['Paid', 'Pending'], 'default' => 'Pending'],
            'payout_date' => ['type' => 'DATE', 'null' => true],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('teacher_id');
        $this->forge->createTable('teacher_salaries', true);
    }

    public function down()
    {
        $this->forge->dropTable('teacher_salaries', true);
    }
}
