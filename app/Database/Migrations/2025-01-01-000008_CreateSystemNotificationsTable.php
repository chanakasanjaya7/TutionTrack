<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateSystemNotificationsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'title' => ['type' => 'VARCHAR', 'constraint' => 200],
            'message' => ['type' => 'TEXT'],
            'type' => ['type' => 'ENUM', 'constraint' => ['info', 'warning', 'alert', 'success'], 'default' => 'info'],
            'date' => ['type' => 'VARCHAR', 'constraint' => 50],
            'target' => ['type' => 'ENUM', 'constraint' => ['all', 'students', 'teachers', 'admin'], 'default' => 'all'],
            'is_read' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 0],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('target');
        $this->forge->createTable('system_notifications', true);
    }

    public function down()
    {
        $this->forge->dropTable('system_notifications', true);
    }
}
