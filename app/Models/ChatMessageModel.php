<?php

namespace App\Models;

use CodeIgniter\Model;

class ChatMessageModel extends Model
{
    protected $table            = 'chat_messages';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = [
        'id',
        'sender_id',
        'sender_name',
        'sender_role',
        'recipient_id',
        'message',
        'timestamp',
        'created_at',
    ];

    protected $validationRules = [
        'sender_id'    => 'required|max_length[40]',
        'sender_name'  => 'required|max_length[150]',
        'sender_role'  => 'required|in_list[student,teacher,admin]',
        'recipient_id' => 'required|max_length[40]',
        'message'      => 'required|min_length[1]',
    ];

    public static function formatRow(array $row): array
    {
        return [
            'id'          => $row['id'],
            'senderId'    => $row['sender_id'],
            'senderName'  => $row['sender_name'],
            'senderRole'  => $row['sender_role'],
            'recipientId' => $row['recipient_id'],
            'message'     => $row['message'],
            'timestamp'   => $row['timestamp'],
        ];
    }

    public function getAllFormatted(): array
    {
        $rows = $this->orderBy('created_at', 'ASC')->findAll();
        return array_map([self::class, 'formatRow'], $rows);
    }
}
