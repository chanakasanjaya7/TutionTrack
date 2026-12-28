<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateChatMessagesTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'sender_id' => ['type' => 'VARCHAR', 'constraint' => 40],
            'sender_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'sender_role' => ['type' => 'ENUM', 'constraint' => ['student', 'teacher', 'admin']],
            'recipient_id' => ['type' => 'VARCHAR', 'constraint' => 40, 'default' => 'all'],
            'message' => ['type' => 'TEXT'],
            'timestamp' => ['type' => 'VARCHAR', 'constraint' => 80],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey(['sender_id', 'recipient_id']);
        $this->forge->createTable('chat_messages', true);
    }

    public function down()
    {
        $this->forge->dropTable('chat_messages', true);
    }
}
