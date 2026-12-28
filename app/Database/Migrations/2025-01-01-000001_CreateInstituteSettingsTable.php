<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateInstituteSettingsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => [
                'type'           => 'INT',
                'constraint'     => 11,
                'unsigned'       => true,
                'auto_increment' => true,
            ],
            'name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'tagline' => ['type' => 'VARCHAR', 'constraint' => 255],
            'address' => ['type' => 'VARCHAR', 'constraint' => 255],
            'phone' => ['type' => 'VARCHAR', 'constraint' => 100],
            'email' => ['type' => 'VARCHAR', 'constraint' => 150],
            'website' => ['type' => 'VARCHAR', 'constraint' => 150],
            'principal' => ['type' => 'VARCHAR', 'constraint' => 150],
            'currency' => ['type' => 'VARCHAR', 'constraint' => 10, 'default' => 'LKR'],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('institute_settings', true);
    }

    public function down()
    {
        $this->forge->dropTable('institute_settings', true);
    }
}
