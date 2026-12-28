<?php

namespace App\Controllers\Api;

use App\Models\NotificationModel;
use Config\Database;

class NotificationController extends ApiBaseController
{
    public function create()
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $input   = $this->jsonInput();
        $title   = trim((string) ($input['title'] ?? ''));
        $msg     = trim((string) ($input['message'] ?? ''));

        if ($title === '' || $msg === '') {
            return $this->fail('Title and message are required.', 422);
        }
        if (mb_strlen($title) > 200 || mb_strlen($msg) > 5000) {
            return $this->fail('Notification title or message exceeds allowed length.', 422);
        }

        $type   = trim((string) ($input['type'] ?? 'info'));
        $target = trim((string) ($input['target'] ?? 'all'));

        if (! in_array($type, ['info', 'warning', 'alert', 'success'], true)) {
            $type = 'info';
        }
        if (! in_array($target, ['all', 'students', 'teachers', 'admin'], true)) {
            $target = 'all';
        }

        if ($role === 'teacher' && ! in_array($target, ['all', 'students'], true)) {
            return $this->fail('Teachers may only publish announcements for students or all users.', 403);
        }

        $model = new NotificationModel();
        $row   = [
            'id'         => 'NOT' . time() . random_int(10, 99),
            'title'      => $title,
            'message'    => $msg,
            'type'       => $type,
            'date'       => 'Today',
            'target'     => $target,
            'is_read'    => 0,
            'created_at' => date('Y-m-d H:i:s'),
        ];

        $db = Database::connect();
        $db->transBegin();

        if (! $model->insert($row, false)) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to publish notification.', 500);
        }
        $db->transCommit();

        return $this->ok(['notification' => NotificationModel::formatRow($row)], 201);
    }

    public function markRead(string $id)
    {
        $session = session();
        $role    = (string) $session->get('user_role');
        $model   = new NotificationModel();
        $notif   = $model->find($id);

        if (! $notif) {
            return $this->fail('Notification not found.', 404);
        }

        $target = (string) ($notif['target'] ?? 'all');
        if ($role === 'student' && ! in_array($target, ['all', 'students'], true)) {
            return $this->fail('Access denied.', 403);
        }
        if ($role === 'teacher' && ! in_array($target, ['all', 'teachers'], true)) {
            return $this->fail('Access denied.', 403);
        }

        $db = Database::connect();
        $db->transBegin();
        $model->update($id, ['is_read' => 1]);

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update notification.', 500);
        }
        $db->transCommit();

        return $this->ok(['id' => $id, 'isRead' => true]);
    }
}
