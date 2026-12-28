<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateTeachersTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'title' => ['type' => 'VARCHAR', 'constraint' => 80],
            'subject' => ['type' => 'VARCHAR', 'constraint' => 120],
            'grades_json' => ['type' => 'TEXT'],
            'phone' => ['type' => 'VARCHAR', 'constraint' => 40],
            'email' => ['type' => 'VARCHAR', 'constraint' => 150],
            'qualification' => ['type' => 'VARCHAR', 'constraint' => 255],
            'photo_url' => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'password_hash' => ['type' => 'VARCHAR', 'constraint' => 255],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('email');
        $this->forge->createTable('teachers', true);
    }

    public function down()
    {
        $this->forge->dropTable('teachers', true);
    }
}
