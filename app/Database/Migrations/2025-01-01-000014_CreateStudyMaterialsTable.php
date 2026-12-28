<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateStudyMaterialsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id' => ['type' => 'VARCHAR', 'constraint' => 50],
            'class_id' => ['type' => 'VARCHAR', 'constraint' => 30],
            'class_name' => ['type' => 'VARCHAR', 'constraint' => 180],
            'teacher_name' => ['type' => 'VARCHAR', 'constraint' => 150],
            'title' => ['type' => 'VARCHAR', 'constraint' => 200],
            'file_type' => ['type' => 'ENUM', 'constraint' => ['PDF', 'Video', 'Notes', 'Past Paper'], 'default' => 'PDF'],
            'file_url' => ['type' => 'VARCHAR', 'constraint' => 255],
            'upload_date' => ['type' => 'DATE'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addKey('class_id');
        $this->forge->createTable('study_materials', true);
    }

    public function down()
    {
        $this->forge->dropTable('study_materials', true);
    }
}
