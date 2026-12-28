<?php

namespace App\Controllers\Api;

use App\Models\ChatMessageModel;
use App\Models\StudentModel;
use App\Models\TeacherModel;
use Config\Database;

class MessageController extends ApiBaseController
{
    public function create()
    {
        $session = session();
        $input   = $this->jsonInput();
        $message = trim((string) ($input['message'] ?? ''));

        if ($message === '' || mb_strlen($message) > 2000) {
            return $this->fail('Message content must be between 1 and 2000 characters.', 422);
        }

        $recipientId = trim((string) ($input['recipientId'] ?? 'all'));
        if ($recipientId === '') {
            $recipientId = 'all';
        }
        if (strlen($recipientId) > 40) {
            return $this->fail('Recipient ID is too long.', 422);
        }

        if ($recipientId !== 'all' && $recipientId !== 'admin') {
            $isStudent = (new StudentModel())->find($recipientId) !== null;
            $isTeacher = (new TeacherModel())->find($recipientId) !== null;
            if (! $isStudent && ! $isTeacher) {
                return $this->fail('Message recipient not found.', 404);
            }
        }

        $model = new ChatMessageModel();
        $row   = [
            'id'           => 'MSG' . time() . random_int(10, 99),
            'sender_id'    => (string) $session->get('user_id'),
            'sender_name'  => (string) $session->get('user_name'),
            'sender_role'  => (string) $session->get('user_role'),
            'recipient_id' => $recipientId,
            'message'      => $message,
            'timestamp'    => 'Just now',
            'created_at'   => date('Y-m-d H:i:s'),
        ];

        $db = Database::connect();
        $db->transBegin();

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to send chat message.', 500);
        }
        $db->transCommit();

        return $this->ok(['chatMessage' => ChatMessageModel::formatRow($row)], 201);
    }
}
