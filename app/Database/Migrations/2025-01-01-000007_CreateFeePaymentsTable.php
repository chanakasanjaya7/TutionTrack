<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateFeePaymentsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 40],
            'student_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'student_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'grade' => ['type' => 'VARCHAR', 'constraint' => 60],
            'month' => ['type' => 'VARCHAR', 'constraint' => 60],
            'amount' => ['type' => 'DECIMAL', 'constraint' => '10,2'],
            'date' => ['type' => 'DATE'],
            'payment_method' => ['type' => 'ENUM', 'constraint' => ['Cash', 'Card', 'Online / Bank Transfer'], 'default' => 'Cash'],
            'status' => ['type' => 'ENUM', 'constraint' => ['Paid', 'Pending', 'Overdue'], 'default' => 'Paid'],
            'collected_by' => ['type' => 'VARCHAR', 'constraint' => 120],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('student_id');
        $this->forge->createTable('fee_payments', true);
    }

    public function down()
    {
        $this->forge->dropTable('fee_payments', true);
    }
}
