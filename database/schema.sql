-- TuitionTrack (Sudarshi Institute) MySQL Database Schema
-- Compatible with XAMPP / MariaDB / MySQL 8.0+
-- Recommended workflow: use CodeIgniter 4 migrations (`php spark migrate`)
-- and seeders (`php spark db:seed InitialSeeder`) after creating `tuitiontrack_db`.

CREATE DATABASE IF NOT EXISTS `tuitiontrack_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `tuitiontrack_db`;

CREATE TABLE IF NOT EXISTS `institute_settings` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `tagline` VARCHAR(255) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `website` VARCHAR(150) NOT NULL,
  `principal` VARCHAR(150) NOT NULL,
  `currency` VARCHAR(10) NOT NULL DEFAULT 'LKR',
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(80) NOT NULL UNIQUE,
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `must_change_password` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `teachers` (
  `id` VARCHAR(30) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `title` VARCHAR(80) NOT NULL,
  `subject` VARCHAR(120) NOT NULL,
  `grades_json` TEXT NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `qualification` VARCHAR(255) NOT NULL,
  `photo_url` VARCHAR(255) NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_teachers_email` (`email`),
  KEY `idx_teachers_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `students` (
  `id` VARCHAR(30) NOT NULL,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `dob` DATE NOT NULL,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL DEFAULT 'Male',
  `address` VARCHAR(255) NOT NULL,
  `student_phone` VARCHAR(40) NOT NULL,
  `guardian_name` VARCHAR(150) NOT NULL,
  `guardian_phone` VARCHAR(40) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `stream` VARCHAR(100) NULL,
  `subjects_json` TEXT NOT NULL,
  `enrolled_date` DATE NOT NULL,
  `photo_url` VARCHAR(255) NULL,
  `status` ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
  `monthly_fee` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `barcode` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_students_grade` (`grade`),
  KEY `idx_students_phone` (`student_phone`),
  KEY `idx_students_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tuition_classes` (
  `id` VARCHAR(30) NOT NULL,
  `subject` VARCHAR(120) NOT NULL,
  `teacher_id` VARCHAR(30) NOT NULL,
  `teacher_name` VARCHAR(120) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `stream` VARCHAR(100) NULL,
  `day` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
  `start_time` VARCHAR(30) NOT NULL,
  `end_time` VARCHAR(30) NOT NULL,
  `room` VARCHAR(100) NOT NULL,
  `monthly_fee` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('Active', 'Canceled', 'Postponed') NOT NULL DEFAULT 'Active',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_classes_teacher` (`teacher_id`),
  KEY `idx_classes_grade_status` (`grade`, `status`),
  CONSTRAINT `fk_classes_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `attendance_records` (
  `id` VARCHAR(50) NOT NULL,
  `student_id` VARCHAR(30) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `class_id` VARCHAR(30) NOT NULL,
  `class_name` VARCHAR(180) NOT NULL,
  `date` DATE NOT NULL,
  `time` VARCHAR(30) NOT NULL,
  `status` ENUM('Present', 'Absent', 'Late') NOT NULL DEFAULT 'Present',
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_attendance_student_date` (`student_id`, `date`),
  KEY `idx_attendance_class` (`class_id`),
  KEY `idx_attendance_date_status` (`date`, `status`),
  CONSTRAINT `fk_attendance_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_class` FOREIGN KEY (`class_id`) REFERENCES `tuition_classes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `fee_payments` (
  `id` VARCHAR(40) NOT NULL,
  `student_id` VARCHAR(30) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `month` VARCHAR(60) NOT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `date` DATE NOT NULL,
  `payment_method` ENUM('Cash', 'Card', 'Online / Bank Transfer') NOT NULL DEFAULT 'Cash',
  `status` ENUM('Paid', 'Pending', 'Overdue') NOT NULL DEFAULT 'Paid',
  `collected_by` VARCHAR(120) NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_fee_student` (`student_id`),
  KEY `idx_fee_student_month` (`student_id`, `month`),
  KEY `idx_fee_status` (`status`),
  CONSTRAINT `fk_fees_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `system_notifications` (
  `id` VARCHAR(50) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `type` ENUM('info', 'warning', 'alert', 'success') NOT NULL DEFAULT 'info',
  `date` VARCHAR(50) NOT NULL,
  `target` ENUM('all', 'students', 'teachers', 'admin') NOT NULL DEFAULT 'all',
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_notif_target` (`target`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `teacher_remarks` (
  `id` VARCHAR(50) NOT NULL,
  `student_id` VARCHAR(30) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `teacher_id` VARCHAR(30) NULL,
  `teacher_name` VARCHAR(150) NOT NULL,
  `subject` VARCHAR(120) NOT NULL,
  `remark` TEXT NOT NULL,
  `category` ENUM('Academic', 'Behavior', 'Attendance', 'Reminder') NOT NULL DEFAULT 'Academic',
  `date` DATE NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_remark_student` (`student_id`),
  KEY `idx_remark_teacher` (`teacher_id`),
  CONSTRAINT `fk_remarks_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_remarks_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `exam_marks` (
  `id` VARCHAR(50) NOT NULL,
  `student_id` VARCHAR(30) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `subject` VARCHAR(120) NOT NULL,
  `exam_name` VARCHAR(160) NOT NULL,
  `marks` DECIMAL(6,2) NOT NULL,
  `max_marks` DECIMAL(6,2) NOT NULL DEFAULT 100.00,
  `grade_letter` ENUM('A', 'B', 'C', 'S', 'W') NOT NULL,
  `teacher_id` VARCHAR(30) NULL,
  `teacher_name` VARCHAR(150) NOT NULL,
  `date` DATE NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_exam_student` (`student_id`),
  KEY `idx_exam_teacher` (`teacher_id`),
  CONSTRAINT `fk_exams_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_exams_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enrollment_requests` (
  `id` VARCHAR(50) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `dob` DATE NOT NULL,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL DEFAULT 'Male',
  `address` VARCHAR(255) NOT NULL,
  `student_phone` VARCHAR(40) NOT NULL,
  `guardian_name` VARCHAR(150) NOT NULL,
  `guardian_phone` VARCHAR(40) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `grade` VARCHAR(60) NOT NULL,
  `selected_class_id` VARCHAR(30) NULL,
  `selected_class_name` VARCHAR(180) NOT NULL,
  `date` DATE NOT NULL,
  `status` ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_enroll_status` (`status`),
  KEY `idx_enroll_class` (`selected_class_id`),
  CONSTRAINT `fk_enroll_class` FOREIGN KEY (`selected_class_id`) REFERENCES `tuition_classes` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `assignments` (
  `id` VARCHAR(50) NOT NULL,
  `class_id` VARCHAR(30) NOT NULL,
  `class_name` VARCHAR(180) NOT NULL,
  `teacher_id` VARCHAR(30) NOT NULL,
  `teacher_name` VARCHAR(150) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT NOT NULL,
  `due_date` DATE NOT NULL,
  `max_score` INT NOT NULL DEFAULT 100,
  `submissions_count` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_assign_class` (`class_id`),
  KEY `idx_assign_teacher` (`teacher_id`),
  CONSTRAINT `fk_assign_class` FOREIGN KEY (`class_id`) REFERENCES `tuition_classes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_assign_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `assignment_submissions` (
  `id` VARCHAR(50) NOT NULL,
  `assignment_id` VARCHAR(50) NOT NULL,
  `student_id` VARCHAR(30) NOT NULL,
  `student_name` VARCHAR(150) NOT NULL,
  `submitted_date` DATE NOT NULL,
  `file_url` VARCHAR(255) NULL,
  `answer_text` TEXT NULL,
  `status` ENUM('Submitted', 'Graded') NOT NULL DEFAULT 'Submitted',
  `score` DECIMAL(6,2) NULL,
  `feedback` TEXT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_sub_assign_student` (`assignment_id`, `student_id`),
  KEY `idx_sub_student` (`student_id`),
  CONSTRAINT `fk_sub_assignment` FOREIGN KEY (`assignment_id`) REFERENCES `assignments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_sub_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `study_materials` (
  `id` VARCHAR(50) NOT NULL,
  `class_id` VARCHAR(30) NOT NULL,
  `class_name` VARCHAR(180) NOT NULL,
  `teacher_name` VARCHAR(150) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `file_type` ENUM('PDF', 'Video', 'Notes', 'Past Paper') NOT NULL DEFAULT 'PDF',
  `file_url` VARCHAR(255) NOT NULL,
  `upload_date` DATE NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_mat_class` (`class_id`),
  CONSTRAINT `fk_materials_class` FOREIGN KEY (`class_id`) REFERENCES `tuition_classes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `chat_messages` (
  `id` VARCHAR(50) NOT NULL,
  `sender_id` VARCHAR(40) NOT NULL,
  `sender_name` VARCHAR(150) NOT NULL,
  `sender_role` ENUM('student', 'teacher', 'admin') NOT NULL,
  `recipient_id` VARCHAR(40) NOT NULL DEFAULT 'all',
  `message` TEXT NOT NULL,
  `timestamp` VARCHAR(80) NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_msg_participants` (`sender_id`, `recipient_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `teacher_salaries` (
  `id` VARCHAR(50) NOT NULL,
  `teacher_id` VARCHAR(30) NOT NULL,
  `teacher_name` VARCHAR(150) NOT NULL,
  `subject` VARCHAR(120) NOT NULL,
  `month` VARCHAR(60) NOT NULL,
  `active_students_count` INT NOT NULL DEFAULT 0,
  `total_collected` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `institute_commission` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `net_payout` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('Paid', 'Pending') NOT NULL DEFAULT 'Pending',
  `payout_date` DATE NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  KEY `idx_sal_teacher` (`teacher_id`),
  KEY `idx_sal_teacher_month` (`teacher_id`, `month`),
  CONSTRAINT `fk_salaries_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
