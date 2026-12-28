<?php

namespace App\Database\Seeds;

use CodeIgniter\CLI\CLI;
use CodeIgniter\Database\Seeder;

class InitialSeeder extends Seeder
{
    private function resolveSeedPassword(string $envKey, string $label, array &$generatedNotes): string
    {
        $configured = trim((string) env($envKey, ''));
        if ($configured !== '') {
            return $configured;
        }

        $generated        = bin2hex(random_bytes(8));
        $generatedNotes[] = $label . ': ' . $generated;
        return $generated;
    }

    public function run()
    {
        if (defined('ENVIRONMENT') && ENVIRONMENT === 'production') {
            throw new \RuntimeException(
                'InitialSeeder is disabled in production. Use `php spark app:setup-admin` to create your administrator account.'
            );
        }

        $now            = date('Y-m-d H:i:s');
        $generatedNotes = [];

        $adminPassword    = $this->resolveSeedPassword('SEED_ADMIN_PASSWORD', 'Admin (username: admin)', $generatedNotes);
        $directorPassword = $this->resolveSeedPassword('SEED_DIRECTOR_PASSWORD', 'Director (username: sudarshi)', $generatedNotes);
        $teacherPassword  = $this->resolveSeedPassword('SEED_TEACHER_PASSWORD', 'Demo Teachers (TCH001-TCH008)', $generatedNotes);
        $studentPassword  = $this->resolveSeedPassword('SEED_STUDENT_PASSWORD', 'Demo Students (STU2025001-STU2025008)', $generatedNotes);

        $teacherDefaultHash = password_hash($teacherPassword, PASSWORD_DEFAULT);
        $studentDefaultHash = password_hash($studentPassword, PASSWORD_DEFAULT);
        $hasMustChangeCol   = $this->db->fieldExists('must_change_password', 'admins');

        $this->db->transException(true)->transStart();

        // Clear tables in child-to-parent order to respect foreign-key constraints cleanly
        $tables = [
            'teacher_salaries',
            'chat_messages',
            'study_materials',
            'assignment_submissions',
            'assignments',
            'enrollment_requests',
            'exam_marks',
            'teacher_remarks',
            'system_notifications',
            'fee_payments',
            'attendance_records',
            'tuition_classes',
            'students',
            'teachers',
            'admins',
            'institute_settings',
        ];
        foreach ($tables as $table) {
             $this->db->table($table)->where('1=1', null, false)->delete();
        }

        // 1. Institute Settings
        $this->db->table('institute_settings')->insert([
            'name'       => 'Sudarshi Institute',
            'tagline'    => 'Excellence in Tuition & Higher Education',
            'address'    => 'No. 45, Temple Road, Nugegoda, Sri Lanka',
            'phone'      => '+94 11 282 4590 / +94 77 123 4567',
            'email'      => 'info@sudarshi-institute.lk',
            'website'    => 'www.sudarshi-institute.lk',
            'principal'  => 'Deshamanya Dr. S. Sudarshi',
            'currency'   => 'LKR',
            'updated_at' => $now,
        ]);

        // 2. Admins (must change temporary dev password on first login)
        $adminRows = [
            [
                'username'      => 'admin',
                'full_name'     => 'Institute Administrator',
                'email'         => 'admin@sudarshi-institute.lk',
                'password_hash' => password_hash($adminPassword, PASSWORD_DEFAULT),
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'username'      => 'sudarshi',
                'full_name'     => 'Deshamanya Dr. S. Sudarshi',
                'email'         => 'director@sudarshi-institute.lk',
                'password_hash' => password_hash($directorPassword, PASSWORD_DEFAULT),
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
        ];
        if ($hasMustChangeCol) {
            foreach ($adminRows as &$row) {
                $row['must_change_password'] = 1;
            }
            unset($row);
        }
        $this->db->table('admins')->insertBatch($adminRows);

        // 3. Teachers
        $this->db->table('teachers')->insertBatch([
            [
                'id'            => 'TCH001',
                'name'          => 'Mr. Sunil Perera',
                'title'         => 'Mr. Perera',
                'subject'       => 'Mathematics',
                'grades_json'   => json_encode(['Grade 9', 'Grade 10', 'Grade 11']),
                'phone'         => '+94 71 456 7890',
                'email'         => 'sunil.perera@sudarshi-institute.lk',
                'qualification' => 'B.Sc. (Hons) Mathematics, PGDE (University of Colombo)',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH002',
                'name'          => 'Dr. Anura Silva',
                'title'         => 'Dr. Silva',
                'subject'       => 'Science',
                'grades_json'   => json_encode(['Grade 10', 'Grade 11']),
                'phone'         => '+94 77 987 6543',
                'email'         => 'anura.silva@sudarshi-institute.lk',
                'qualification' => 'Ph.D. in Molecular Biology, B.Sc. (First Class)',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH003',
                'name'          => 'Ms. Shanika Fernando',
                'title'         => 'Ms. Fernando',
                'subject'       => 'English',
                'grades_json'   => json_encode(['Grade 9', 'Grade 10', 'Grade 11', 'A/L General English']),
                'phone'         => '+94 70 334 5566',
                'email'         => 'shanika.f@sudarshi-institute.lk',
                'qualification' => 'BA in English Linguistics, Cambridge CELTA Certified',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH004',
                'name'          => 'Prof. Kalinga Bandara',
                'title'         => 'Prof. Bandara',
                'subject'       => 'A/L Physics',
                'grades_json'   => json_encode(['Grade 12 (A/L)', 'Grade 13 (A/L)']),
                'phone'         => '+94 76 112 2334',
                'email'         => 'kalinga.bandara@sudarshi-institute.lk',
                'qualification' => 'M.Sc., Ph.D. Physics (UK), Former Senior Lecturer',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH005',
                'name'          => 'Mr. Chaminda Wickramasinghe',
                'title'         => 'Mr. Wickramasinghe',
                'subject'       => 'A/L Chemistry',
                'grades_json'   => json_encode(['Grade 12 (A/L)', 'Grade 13 (A/L)']),
                'phone'         => '+94 72 889 9001',
                'email'         => 'chaminda.w@sudarshi-institute.lk',
                'qualification' => 'B.Sc. Chemistry Sp. (University of Peradeniya)',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH006',
                'name'          => 'Mrs. Nimali Jayasinghe',
                'title'         => 'Mrs. Jayasinghe',
                'subject'       => 'Sinhala Language & Literature',
                'grades_json'   => json_encode(['Grade 9', 'Grade 10', 'Grade 11']),
                'phone'         => '+94 77 665 4433',
                'email'         => 'nimali.j@sudarshi-institute.lk',
                'qualification' => 'BA (Hons) Sinhala, M.Ed. (OUSL)',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH007',
                'name'          => 'Mr. Roshan De Alwis',
                'title'         => 'Mr. De Alwis',
                'subject'       => 'Commerce & Accounting',
                'grades_json'   => json_encode(['Grade 10', 'Grade 11', 'Grade 12 (A/L)']),
                'phone'         => '+94 71 887 6655',
                'email'         => 'roshan.alwis@sudarshi-institute.lk',
                'qualification' => 'FCA, ACMA, B.Com (Sp.)',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
            [
                'id'            => 'TCH008',
                'name'          => 'Mr. Gayan Dissanayake',
                'title'         => 'Mr. Dissanayake',
                'subject'       => 'Information Technology (ICT)',
                'grades_json'   => json_encode(['Grade 10', 'Grade 11', 'Grade 12 (A/L)']),
                'phone'         => '+94 78 554 4332',
                'email'         => 'gayan.ict@sudarshi-institute.lk',
                'qualification' => 'B.Sc. in Computer Science (UCSC), MCS',
                'photo_url'     => null,
                'password_hash' => $teacherDefaultHash,
                'created_at'    => $now,
                'updated_at'    => $now,
            ],
        ]);

        // 4. Classes
        $this->db->table('tuition_classes')->insertBatch([
            ['id' => 'CLS001', 'subject' => 'Mathematics', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Perera', 'grade' => 'Grade 10', 'stream' => 'Science Stream', 'day' => 'Thursday', 'start_time' => '10:00 AM', 'end_time' => '11:30 AM', 'room' => 'Hall A-1', 'monthly_fee' => 2500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS002', 'subject' => 'Science', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Silva', 'grade' => 'Grade 10', 'stream' => 'Science Stream', 'day' => 'Thursday', 'start_time' => '02:00 PM', 'end_time' => '03:30 PM', 'room' => 'Science Lab 1', 'monthly_fee' => 2500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS003', 'subject' => 'English', 'teacher_id' => 'TCH003', 'teacher_name' => 'Ms. Fernando', 'grade' => 'Grade 10', 'stream' => 'All', 'day' => 'Thursday', 'start_time' => '04:00 PM', 'end_time' => '05:30 PM', 'room' => 'Hall B-2', 'monthly_fee' => 2200, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS004', 'subject' => 'Science', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Silva', 'grade' => 'Grade 11', 'stream' => 'O/L Exam Focus', 'day' => 'Friday', 'start_time' => '10:00 AM', 'end_time' => '12:00 PM', 'room' => 'Main Auditorium', 'monthly_fee' => 2600, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS005', 'subject' => 'Mathematics', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Perera', 'grade' => 'Grade 9', 'stream' => 'General', 'day' => 'Friday', 'start_time' => '02:00 PM', 'end_time' => '03:30 PM', 'room' => 'Hall A-2', 'monthly_fee' => 2200, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS006', 'subject' => 'A/L Physics', 'teacher_id' => 'TCH004', 'teacher_name' => 'Prof. Bandara', 'grade' => 'Grade 12 (A/L)', 'stream' => 'Physical Science', 'day' => 'Friday', 'start_time' => '04:00 PM', 'end_time' => '06:30 PM', 'room' => 'Physics Lab Hall', 'monthly_fee' => 3500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS007', 'subject' => 'A/L Chemistry', 'teacher_id' => 'TCH005', 'teacher_name' => 'Mr. Wickramasinghe', 'grade' => 'Grade 12 (A/L)', 'stream' => 'Physical/Bio Science', 'day' => 'Saturday', 'start_time' => '08:00 AM', 'end_time' => '10:30 AM', 'room' => 'Chemistry Theatre', 'monthly_fee' => 3500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS008', 'subject' => 'Commerce & Accounting', 'teacher_id' => 'TCH007', 'teacher_name' => 'Mr. De Alwis', 'grade' => 'Grade 11', 'stream' => 'Commerce', 'day' => 'Saturday', 'start_time' => '11:00 AM', 'end_time' => '01:00 PM', 'room' => 'Hall C-1', 'monthly_fee' => 2400, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS009', 'subject' => 'Information Technology (ICT)', 'teacher_id' => 'TCH008', 'teacher_name' => 'Mr. Dissanayake', 'grade' => 'Grade 10', 'stream' => 'General', 'day' => 'Saturday', 'start_time' => '01:30 PM', 'end_time' => '03:30 PM', 'room' => 'Computer Lab 1', 'monthly_fee' => 2500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS010', 'subject' => 'Sinhala Language', 'teacher_id' => 'TCH006', 'teacher_name' => 'Mrs. Jayasinghe', 'grade' => 'Grade 10', 'stream' => 'General', 'day' => 'Saturday', 'start_time' => '04:00 PM', 'end_time' => '05:30 PM', 'room' => 'Hall B-1', 'monthly_fee' => 2000, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS011', 'subject' => 'History', 'teacher_id' => 'TCH006', 'teacher_name' => 'Mrs. Jayasinghe', 'grade' => 'Grade 10', 'stream' => 'General', 'day' => 'Sunday', 'start_time' => '08:30 AM', 'end_time' => '10:30 AM', 'room' => 'Hall B-2', 'monthly_fee' => 2000, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS012', 'subject' => 'Combined Mathematics', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Perera', 'grade' => 'Grade 13 (A/L)', 'stream' => 'Physical Science', 'day' => 'Sunday', 'start_time' => '11:00 AM', 'end_time' => '01:30 PM', 'room' => 'Main Auditorium', 'monthly_fee' => 3800, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS013', 'subject' => 'Biology Theory', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Silva', 'grade' => 'Grade 13 (A/L)', 'stream' => 'Biological Science', 'day' => 'Sunday', 'start_time' => '02:00 PM', 'end_time' => '04:30 PM', 'room' => 'Main Auditorium', 'monthly_fee' => 3800, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS014', 'subject' => 'A/L Accounting', 'teacher_id' => 'TCH007', 'teacher_name' => 'Mr. De Alwis', 'grade' => 'Grade 13 (A/L)', 'stream' => 'Commerce', 'day' => 'Monday', 'start_time' => '03:30 PM', 'end_time' => '05:30 PM', 'room' => 'Hall C-2', 'monthly_fee' => 3200, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'CLS015', 'subject' => 'A/L ICT', 'teacher_id' => 'TCH008', 'teacher_name' => 'Mr. Dissanayake', 'grade' => 'Grade 12 (A/L)', 'stream' => 'Technology / Science', 'day' => 'Wednesday', 'start_time' => '03:30 PM', 'end_time' => '06:00 PM', 'room' => 'Computer Lab 1', 'monthly_fee' => 3500, 'status' => 'Active', 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 5. Students
        $this->db->table('students')->insertBatch([
            ['id' => 'STU2025001', 'first_name' => 'T.M.', 'last_name' => 'Dilshan', 'dob' => '2009-04-12', 'gender' => 'Male', 'address' => 'No. 18/B, Circular Road, Maharagama', 'student_phone' => '077 234 5678', 'guardian_name' => 'T.M. Gunawardena', 'guardian_phone' => '071 890 1234', 'email' => 'dilshan.tm@gmail.com', 'grade' => 'Grade 10', 'stream' => 'Science Stream', 'subjects_json' => json_encode(['Mathematics', 'Science', 'English', 'Sinhala', 'History', 'ICT']), 'enrolled_date' => '2024-01-15', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 8500, 'barcode' => 'STU2025001', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025002', 'first_name' => 'Kavindu', 'last_name' => 'Senanayake', 'dob' => '2008-08-20', 'gender' => 'Male', 'address' => '24/1, High Level Road, Pannipitiya', 'student_phone' => '076 345 6789', 'guardian_name' => 'N.K. Senanayake', 'guardian_phone' => '077 456 7891', 'email' => 'kavindu.sena@gmail.com', 'grade' => 'Grade 11', 'stream' => 'O/L Exam Focus', 'subjects_json' => json_encode(['Mathematics', 'Science', 'Commerce', 'English']), 'enrolled_date' => '2024-02-10', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 7500, 'barcode' => 'STU2025002', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025003', 'first_name' => 'Rashmi', 'last_name' => 'Bandara', 'dob' => '2009-11-05', 'gender' => 'Female', 'address' => '102, Station Road, Nugegoda', 'student_phone' => '071 456 7892', 'guardian_name' => 'M. Bandara', 'guardian_phone' => '070 123 4567', 'email' => 'rashmi.bandara@gmail.com', 'grade' => 'Grade 10', 'stream' => 'Science Stream', 'subjects_json' => json_encode(['Mathematics', 'Science', 'English', 'ICT']), 'enrolled_date' => '2024-01-18', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 7000, 'barcode' => 'STU2025003', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025004', 'first_name' => 'Sachin', 'last_name' => 'Jayawardena', 'dob' => '2007-03-14', 'gender' => 'Male', 'address' => '56, Pagoda Road, Kotte', 'student_phone' => '078 678 9012', 'guardian_name' => 'S. Jayawardena', 'guardian_phone' => '077 678 9012', 'email' => 'sachin.j@gmail.com', 'grade' => 'Grade 12 (A/L)', 'stream' => 'Physical Science', 'subjects_json' => json_encode(['Combined Mathematics', 'A/L Physics', 'A/L Chemistry']), 'enrolled_date' => '2023-06-01', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 10800, 'barcode' => 'STU2025004', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025005', 'first_name' => 'Minoli', 'last_name' => 'Karunaratne', 'dob' => '2007-09-22', 'gender' => 'Female', 'address' => '88, Mirihana, Nugegoda', 'student_phone' => '075 789 0123', 'guardian_name' => 'H. Karunaratne', 'guardian_phone' => '071 901 2345', 'email' => 'minoli.k@gmail.com', 'grade' => 'Grade 12 (A/L)', 'stream' => 'Biological Science', 'subjects_json' => json_encode(['Biology Theory', 'A/L Chemistry', 'A/L Physics']), 'enrolled_date' => '2023-06-10', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 10800, 'barcode' => 'STU2025005', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025006', 'first_name' => 'Oshada', 'last_name' => 'Fernando', 'dob' => '2010-02-17', 'gender' => 'Male', 'address' => '15, School Avenue, Kohuwala', 'student_phone' => '077 890 1235', 'guardian_name' => 'P. Fernando', 'guardian_phone' => '076 234 5678', 'email' => 'oshada.f@gmail.com', 'grade' => 'Grade 9', 'stream' => 'General', 'subjects_json' => json_encode(['Mathematics', 'English', 'Sinhala']), 'enrolled_date' => '2024-03-01', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 5000, 'barcode' => 'STU2025006', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025007', 'first_name' => 'Sanduni', 'last_name' => 'Perera', 'dob' => '2008-12-30', 'gender' => 'Female', 'address' => '41, Wijerama Junction, Gangodawila', 'student_phone' => '072 901 2346', 'guardian_name' => 'L. Perera', 'guardian_phone' => '077 345 6789', 'email' => 'sanduni.p@gmail.com', 'grade' => 'Grade 11', 'stream' => 'Commerce', 'subjects_json' => json_encode(['Commerce & Accounting', 'Mathematics', 'English']), 'enrolled_date' => '2024-01-20', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 6500, 'barcode' => 'STU2025007', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
            ['id' => 'STU2025008', 'first_name' => 'Thisara', 'last_name' => 'Wijerathne', 'dob' => '2006-05-18', 'gender' => 'Male', 'address' => '77/4, Thalawathugoda Road, Madiwela', 'student_phone' => '071 012 3457', 'guardian_name' => 'K. Wijerathne', 'guardian_phone' => '078 456 7890', 'email' => 'thisara.w@gmail.com', 'grade' => 'Grade 13 (A/L)', 'stream' => 'Commerce', 'subjects_json' => json_encode(['A/L Accounting', 'Economics', 'Business Studies']), 'enrolled_date' => '2023-01-10', 'photo_url' => null, 'status' => 'Active', 'monthly_fee' => 9000, 'barcode' => 'STU2025008', 'password_hash' => $studentDefaultHash, 'created_at' => $now, 'updated_at' => $now],
        ]);

        // 6. Notifications
        $this->db->table('system_notifications')->insertBatch([
            ['id' => 'NOT001', 'title' => 'Class canceled: Grade 10 Maths', 'message' => 'Grade 10 Mathematics class scheduled for next Tuesday is rescheduled due to hall maintenance.', 'type' => 'warning', 'date' => 'Today', 'target' => 'all', 'is_read' => 0, 'created_at' => $now],
            ['id' => 'NOT002', 'title' => 'New student registered: T.M.Dilshan', 'message' => 'New student registration STU2025001 has been enrolled to Grade 10 Science Stream.', 'type' => 'info', 'date' => 'Today', 'target' => 'admin', 'is_read' => 0, 'created_at' => $now],
            ['id' => 'NOT003', 'title' => 'Fee Reminder', 'message' => 'November tuition fee is due on 25th October 2025.', 'type' => 'alert', 'date' => 'Today', 'target' => 'students', 'is_read' => 0, 'created_at' => $now],
            ['id' => 'NOT004', 'title' => 'Class Update', 'message' => 'Science class on Friday will start 30 minutes early.', 'type' => 'info', 'date' => 'Yesterday', 'target' => 'students', 'is_read' => 0, 'created_at' => $now],
            ['id' => 'NOT005', 'title' => 'Term Exam Timetable Published', 'message' => 'Mid-year revision mock tests for Grade 10 and Grade 11 commence next Monday.', 'type' => 'info', 'date' => '2 days ago', 'target' => 'all', 'is_read' => 1, 'created_at' => $now],
        ]);

        // 7. Fees
        $this->db->table('fee_payments')->insertBatch([
            ['id' => 'REC-2025-1042', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'month' => 'October 2025', 'amount' => 8500, 'date' => '2025-10-04', 'payment_method' => 'Cash', 'status' => 'Paid', 'collected_by' => 'Admin / Sudarshi Counter 1', 'created_at' => $now],
            ['id' => 'REC-2025-1041', 'student_id' => 'STU2025002', 'student_name' => 'Kavindu Senanayake', 'grade' => 'Grade 11', 'month' => 'October 2025', 'amount' => 7500, 'date' => '2025-10-05', 'payment_method' => 'Card', 'status' => 'Paid', 'collected_by' => 'Admin / Sudarshi Counter 1', 'created_at' => $now],
            ['id' => 'REC-2025-1040', 'student_id' => 'STU2025003', 'student_name' => 'Rashmi Bandara', 'grade' => 'Grade 10', 'month' => 'October 2025', 'amount' => 7000, 'date' => '2025-10-06', 'payment_method' => 'Cash', 'status' => 'Paid', 'collected_by' => 'Admin / Sudarshi Counter 2', 'created_at' => $now],
            ['id' => 'REC-2025-1039', 'student_id' => 'STU2025004', 'student_name' => 'Sachin Jayawardena', 'grade' => 'Grade 12 (A/L)', 'month' => 'October 2025', 'amount' => 10800, 'date' => '2025-10-07', 'payment_method' => 'Online / Bank Transfer', 'status' => 'Paid', 'collected_by' => 'System Online', 'created_at' => $now],
            ['id' => 'REC-2025-1038', 'student_id' => 'STU2025005', 'student_name' => 'Minoli Karunaratne', 'grade' => 'Grade 12 (A/L)', 'month' => 'October 2025', 'amount' => 10800, 'date' => '2025-10-10', 'payment_method' => 'Cash', 'status' => 'Paid', 'collected_by' => 'Admin / Sudarshi Counter 1', 'created_at' => $now],
            ['id' => 'REC-2025-1037', 'student_id' => 'STU2025006', 'student_name' => 'Oshada Fernando', 'grade' => 'Grade 9', 'month' => 'October 2025', 'amount' => 5000, 'date' => '2025-10-15', 'payment_method' => 'Cash', 'status' => 'Pending', 'collected_by' => 'Pending Collection', 'created_at' => $now],
            ['id' => 'REC-2025-1036', 'student_id' => 'STU2025007', 'student_name' => 'Sanduni Perera', 'grade' => 'Grade 11', 'month' => 'October 2025', 'amount' => 6500, 'date' => '2025-10-16', 'payment_method' => 'Cash', 'status' => 'Pending', 'collected_by' => 'Pending Collection', 'created_at' => $now],
            ['id' => 'REC-2025-1035', 'student_id' => 'STU2025008', 'student_name' => 'Thisara Wijerathne', 'grade' => 'Grade 13 (A/L)', 'month' => 'October 2025', 'amount' => 9000, 'date' => '2025-10-18', 'payment_method' => 'Online / Bank Transfer', 'status' => 'Pending', 'collected_by' => 'Pending Collection', 'created_at' => $now],
        ]);

        // 8. Attendance
        $this->db->table('attendance_records')->insertBatch([
            ['id' => 'ATT001', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'class_id' => 'CLS001', 'class_name' => 'Mathematics - Mr. Perera', 'date' => '2025-10-24', 'time' => '09:55 AM', 'status' => 'Present', 'created_at' => $now],
            ['id' => 'ATT002', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'class_id' => 'CLS002', 'class_name' => 'Science - Dr. Silva', 'date' => '2025-10-24', 'time' => '01:50 PM', 'status' => 'Present', 'created_at' => $now],
            ['id' => 'ATT003', 'student_id' => 'STU2025002', 'student_name' => 'Kavindu Senanayake', 'grade' => 'Grade 11', 'class_id' => 'CLS004', 'class_name' => 'Science - Dr. Silva', 'date' => '2025-10-24', 'time' => '09:58 AM', 'status' => 'Present', 'created_at' => $now],
            ['id' => 'ATT004', 'student_id' => 'STU2025003', 'student_name' => 'Rashmi Bandara', 'grade' => 'Grade 10', 'class_id' => 'CLS001', 'class_name' => 'Mathematics - Mr. Perera', 'date' => '2025-10-24', 'time' => '09:50 AM', 'status' => 'Present', 'created_at' => $now],
            ['id' => 'ATT005', 'student_id' => 'STU2025004', 'student_name' => 'Sachin Jayawardena', 'grade' => 'Grade 12 (A/L)', 'class_id' => 'CLS006', 'class_name' => 'A/L Physics - Prof. Bandara', 'date' => '2025-10-24', 'time' => '03:52 PM', 'status' => 'Present', 'created_at' => $now],
            ['id' => 'ATT006', 'student_id' => 'STU2025006', 'student_name' => 'Oshada Fernando', 'grade' => 'Grade 9', 'class_id' => 'CLS005', 'class_name' => 'Mathematics - Mr. Perera', 'date' => '2025-10-24', 'time' => '02:10 PM', 'status' => 'Late', 'created_at' => $now],
        ]);

        // 9. Exam Marks
        $this->db->table('exam_marks')->insertBatch([
            ['id' => 'EXM001', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'subject' => 'Mathematics', 'exam_name' => 'Term 2 Mid-Year Evaluation', 'marks' => 88, 'max_marks' => 100, 'grade_letter' => 'A', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Sunil Perera', 'date' => '2025-10-15', 'created_at' => $now],
            ['id' => 'EXM002', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'subject' => 'Science', 'exam_name' => 'Term 2 Mid-Year Evaluation', 'marks' => 82, 'max_marks' => 100, 'grade_letter' => 'A', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Anura Silva', 'date' => '2025-10-15', 'created_at' => $now],
            ['id' => 'EXM003', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'grade' => 'Grade 10', 'subject' => 'English', 'exam_name' => 'Term 2 Mid-Year Evaluation', 'marks' => 75, 'max_marks' => 100, 'grade_letter' => 'B', 'teacher_id' => 'TCH003', 'teacher_name' => 'Ms. Shanika Fernando', 'date' => '2025-10-16', 'created_at' => $now],
            ['id' => 'EXM004', 'student_id' => 'STU2025002', 'student_name' => 'Kavindu Senanayake', 'grade' => 'Grade 11', 'subject' => 'Science', 'exam_name' => 'O/L Mock Paper 1', 'marks' => 92, 'max_marks' => 100, 'grade_letter' => 'A', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Anura Silva', 'date' => '2025-10-18', 'created_at' => $now],
        ]);

        // 10. Teacher Remarks
        $this->db->table('teacher_remarks')->insertBatch([
            ['id' => 'REM001', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Sunil Perera', 'subject' => 'Mathematics', 'remark' => 'Excellent analytical skills shown in trigonometry test. Keep up the good work!', 'category' => 'Academic', 'date' => '2025-10-20', 'created_at' => $now],
            ['id' => 'REM002', 'student_id' => 'STU2025001', 'student_name' => 'T.M.Dilshan', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Anura Silva', 'subject' => 'Science', 'remark' => 'Very active participation in biology lab session.', 'category' => 'Academic', 'date' => '2025-10-21', 'created_at' => $now],
        ]);

        // 11. Enrollment Requests
        $this->db->table('enrollment_requests')->insert([
            'id'                  => 'ENR001',
            'student_name'        => 'Nimesh Karunasinghe',
            'dob'                 => '2010-06-14',
            'gender'              => 'Male',
            'address'             => '12, Station Road, Nugegoda',
            'student_phone'       => '077 555 1234',
            'guardian_name'       => 'Sunil Karunasinghe',
            'guardian_phone'      => '071 444 5678',
            'email'               => 'nimesh.k@gmail.com',
            'grade'               => 'Grade 10',
            'selected_class_id'   => 'CLS001',
            'selected_class_name' => 'Mathematics - Mr. Perera',
            'date'                => '2025-10-23',
            'status'              => 'Pending',
            'created_at'          => $now,
        ]);

        // 12. Assignments
        $this->db->table('assignments')->insertBatch([
            ['id' => 'ASN001', 'class_id' => 'CLS001', 'class_name' => 'Mathematics - Mr. Perera', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Sunil Perera', 'title' => 'Trigonometry Problem Set 3', 'description' => 'Solve all problems from pages 45 to 48 in the textbook and submit working notes.', 'due_date' => '2025-10-30', 'max_score' => 100, 'submissions_count' => 12, 'created_at' => $now],
            ['id' => 'ASN002', 'class_id' => 'CLS002', 'class_name' => 'Science - Dr. Silva', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Anura Silva', 'title' => 'Cell Structure & Microscope Lab Report', 'description' => 'Prepare a detailed lab report on plant cell osmosis observed during practical sessions.', 'due_date' => '2025-11-02', 'max_score' => 50, 'submissions_count' => 15, 'created_at' => $now],
        ]);

        // 13. Assignment Submissions
        $this->db->table('assignment_submissions')->insert([
            'id'             => 'SUB001',
            'assignment_id'  => 'ASN001',
            'student_id'     => 'STU2025001',
            'student_name'   => 'T.M.Dilshan',
            'submitted_date' => '2025-10-24',
            'file_url'       => null,
            'answer_text'    => 'Completed all 10 problems on trigonometry. Attached scanned working sheet.',
            'status'         => 'Graded',
            'score'          => 95,
            'feedback'       => 'Outstanding work! Clear steps and neat diagrams.',
            'created_at'     => $now,
        ]);

        // 14. Study Materials
        $this->db->table('study_materials')->insertBatch([
            ['id' => 'MAT001', 'class_id' => 'CLS001', 'class_name' => 'Mathematics - Mr. Perera', 'teacher_name' => 'Mr. Sunil Perera', 'title' => 'Trigonometry Quick Reference Guide.pdf', 'file_type' => 'PDF', 'file_url' => '#', 'upload_date' => '2025-10-10', 'created_at' => $now],
            ['id' => 'MAT002', 'class_id' => 'CLS002', 'class_name' => 'Science - Dr. Silva', 'teacher_name' => 'Dr. Anura Silva', 'title' => 'Cell Biology Summary Notes.pdf', 'file_type' => 'Notes', 'file_url' => '#', 'upload_date' => '2025-10-12', 'created_at' => $now],
            ['id' => 'MAT003', 'class_id' => 'CLS006', 'class_name' => 'A/L Physics - Prof. Bandara', 'teacher_name' => 'Prof. Kalinga Bandara', 'title' => 'Mechanics Past Paper Discussion 2024.pdf', 'file_type' => 'Past Paper', 'file_url' => '#', 'upload_date' => '2025-10-15', 'created_at' => $now],
        ]);

        // 15. Chat Messages
        $this->db->table('chat_messages')->insertBatch([
            ['id' => 'MSG001', 'sender_id' => 'STU2025001', 'sender_name' => 'T.M.Dilshan', 'sender_role' => 'student', 'recipient_id' => 'TCH001', 'message' => 'Sir, could you please explain question 7 from the trigonometry assignment?', 'timestamp' => 'Yesterday, 4:15 PM', 'created_at' => $now],
            ['id' => 'MSG002', 'sender_id' => 'TCH001', 'sender_name' => 'Mr. Sunil Perera', 'sender_role' => 'teacher', 'recipient_id' => 'STU2025001', 'message' => 'Certainly Dilshan. Remember to use the sine rule ratio for triangle ABC first.', 'timestamp' => 'Yesterday, 5:30 PM', 'created_at' => $now],
        ]);

        // 16. Teacher Salaries
        $this->db->table('teacher_salaries')->insertBatch([
            ['id' => 'SAL001', 'teacher_id' => 'TCH001', 'teacher_name' => 'Mr. Sunil Perera', 'subject' => 'Mathematics', 'month' => 'October 2025', 'active_students_count' => 78, 'total_collected' => 195000, 'institute_commission' => 39000, 'net_payout' => 156000, 'status' => 'Paid', 'payout_date' => '2025-10-25', 'created_at' => $now],
            ['id' => 'SAL002', 'teacher_id' => 'TCH002', 'teacher_name' => 'Dr. Anura Silva', 'subject' => 'Science', 'month' => 'October 2025', 'active_students_count' => 65, 'total_collected' => 169000, 'institute_commission' => 33800, 'net_payout' => 135200, 'status' => 'Pending', 'payout_date' => null, 'created_at' => $now],
            ['id' => 'SAL003', 'teacher_id' => 'TCH003', 'teacher_name' => 'Ms. Shanika Fernando', 'subject' => 'English', 'month' => 'October 2025', 'active_students_count' => 52, 'total_collected' => 114400, 'institute_commission' => 22880, 'net_payout' => 91520, 'status' => 'Pending', 'payout_date' => null, 'created_at' => $now],
        ]);

        $this->db->transComplete();

        if (is_cli() && ! empty($generatedNotes)) {
            CLI::write('Generated one-time development seed credentials (change after first login):', 'yellow');
            foreach ($generatedNotes as $line) {
                CLI::write('  - ' . $line, 'green');
            }
        }
    }
}
