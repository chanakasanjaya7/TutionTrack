<?php

namespace App\Models;

use CodeIgniter\Model;

class StudyMaterialModel extends Model
{
    protected $table            = 'study_materials';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'class_id',
        'class_name',
        'teacher_name',
        'title',
        'file_type',
        'file_url',
        'upload_date',
        'created_at',
    ];

    protected $validationRules = [
        'class_id'     => 'required|max_length[30]',
        'class_name'   => 'required|max_length[180]',
        'teacher_name' => 'required|max_length[150]',
        'title'        => 'required|max_length[200]',
        'file_type'    => 'required|in_list[PDF,Video,Notes,Past Paper]',
        'file_url'     => 'required|max_length[255]',
        'upload_date'  => 'required|valid_date[Y-m-d]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'classId'     => $row['class_id'],
            'className'   => $row['class_name'],
            'teacherName' => $row['teacher_name'],
            'title'       => $row['title'],
            'fileType'    => $row['file_type'],
            'fileUrl'     => $row['file_url'],
            'uploadDate'  => $row['upload_date'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
