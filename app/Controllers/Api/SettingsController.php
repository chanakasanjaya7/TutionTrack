<?php

namespace App\Controllers\Api;

use App\Database\Seeds\InitialSeeder;
use App\Models\InstituteSettingModel;
use Config\Database;

class SettingsController extends ApiBaseController
{
    public function updateInstitute()
    {
        $input = $this->jsonInput();
        $model = new InstituteSettingModel();
        $first = $model->first();

        $name = trim((string) ($input['name'] ?? ($first['name'] ?? 'Sudarshi Institute')));
        if ($name === '') {
            return $this->fail('Institute name is required.', 422);
        }

        $email = trim((string) ($input['email'] ?? ($first['email'] ?? '')));
        if ($email !== '' && ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return $this->fail('Please provide a valid institute email address.', 422);
        }

        $data = [
            'name'       => $name,
            'tagline'    => trim((string) ($input['tagline'] ?? ($first['tagline'] ?? ''))),
            'address'    => trim((string) ($input['address'] ?? ($first['address'] ?? ''))),
            'phone'      => trim((string) ($input['phone'] ?? ($first['phone'] ?? ''))),
            'email'      => $email,
            'website'    => trim((string) ($input['website'] ?? ($first['website'] ?? ''))),
            'principal'  => trim((string) ($input['principal'] ?? ($first['principal'] ?? ''))),
            'currency'   => trim((string) ($input['currency'] ?? ($first['currency'] ?? 'LKR'))),
            'updated_at' => date('Y-m-d H:i:s'),
        ];

        $db = Database::connect();
        $db->transBegin();

        if ($first) {
            $saved = $model->update($first['id'], $data);
        } else {
            $saved = $model->insert($data);
        }

        if (! $saved) {
            $db->transRollback();
            return $this->fail('Validation failed.', 422, $model->errors());
        }

        if ($db->transStatus() === false) {
            $db->transRollback();
            return $this->fail('Failed to update institute settings.', 500);
        }
        $db->transCommit();

        return $this->ok(['institute' => $model->getInfo()]);
    }

    public function resetDemo()
    {
        if (ENVIRONMENT === 'production') {
            return $this->fail('Demo data reset is disabled in production environments.', 403);
        }

        $seeder = Database::seeder();
        $seeder->call(InitialSeeder::class);

        return $this->ok(['reset' => true]);
    }
}
