<?php

namespace App\Models;

use CodeIgniter\Model;

class NotificationModel extends Model
{
    protected $table            = 'system_notifications';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'title',
        'message',
        'type',
        'date',
        'target',
        'is_read',
        'created_at',
    ];

    protected $validationRules = [
        'title'   => 'required|max_length[200]',
        'message' => 'required|min_length[1]',
        'type'    => 'required|in_list[info,warning,alert,success]',
        'target'  => 'required|in_list[all,students,teachers,admin]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'      => $row['id'],
            'title'   => $row['title'],
            'message' => $row['message'],
            'type'    => $row['type'],
            'date'    => $row['date'],
            'target'  => $row['target'],
            'isRead'  => (bool) $row['is_read'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'DESC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
