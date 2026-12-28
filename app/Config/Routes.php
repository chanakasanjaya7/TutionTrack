<?php

namespace Config;

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

$routes->group('api', ['namespace' => 'App\Controllers\Api'], static function ($routes) {
    // Public endpoints
    $routes->get('bootstrap', 'BootstrapController::index');
    $routes->get('csrf', 'AuthController::csrf');
    $routes->get('auth/setup-status', 'AuthController::setupStatus');
    $routes->post('auth/setup-admin', 'AuthController::setupAdmin');
    $routes->get('auth/me', 'AuthController::me');
    $routes->post('auth/login', 'AuthController::login');
    $routes->post('auth/logout', 'AuthController::logout');
    $routes->post('enrollments', 'EnrollmentController::create');

    // Authenticated user endpoints (all roles)
    $routes->group('', ['filter' => 'auth'], static function ($routes) {
        $routes->post('auth/change-password', 'AuthController::changePassword');
        $routes->get('dashboard/stats', 'DashboardController::stats');

        $routes->get('students/(:segment)', 'StudentController::show/$1');
        $routes->put('students/(:segment)', 'StudentController::update/$1');
        $routes->post('students/(:segment)', 'StudentController::update/$1');

        $routes->get('materials/(:segment)/download', 'AcademicController::downloadMaterial/$1');
        $routes->get('submissions/(:segment)/download', 'AcademicController::downloadSubmission/$1');
        $routes->post('messages', 'MessageController::create');
        $routes->post('notifications/(:segment)/read', 'NotificationController::markRead/$1');
    });

    // Student & Admin assignment submission endpoints
    $routes->group('', ['filter' => ['auth', 'role:student,admin']], static function ($routes) {
        $routes->post('submissions', 'AcademicController::submitAssignment');
    });

    // Teacher & Admin academic/operational endpoints
    $routes->group('', ['filter' => ['auth', 'role:admin,teacher']], static function ($routes) {
        $routes->post('attendance/mark', 'AttendanceController::mark');
        $routes->post('attendance/batch', 'AttendanceController::batch');
        $routes->post('remarks', 'AcademicController::createRemark');
        $routes->delete('remarks/(:segment)', 'AcademicController::deleteRemark/$1');
        $routes->post('exams', 'AcademicController::createExamMark');
        $routes->delete('exams/(:segment)', 'AcademicController::deleteExamMark/$1');
        $routes->post('assignments', 'AcademicController::createAssignment');
        $routes->post('submissions/(:segment)/grade', 'AcademicController::gradeSubmission/$1');
        $routes->post('materials', 'AcademicController::uploadMaterial');
        $routes->post('notifications', 'NotificationController::create');
    });

    // Admin-only management endpoints
    $routes->group('', ['filter' => ['auth', 'role:admin']], static function ($routes) {
        $routes->post('students', 'StudentController::create');
        $routes->delete('students/(:segment)', 'StudentController::delete/$1');

        $routes->post('teachers', 'TeacherController::create');
        $routes->put('teachers/(:segment)', 'TeacherController::update/$1');
        $routes->post('teachers/(:segment)', 'TeacherController::update/$1');
        $routes->delete('teachers/(:segment)', 'TeacherController::delete/$1');

        $routes->post('classes', 'ClassController::create');
        $routes->put('classes/(:segment)', 'ClassController::update/$1');
        $routes->post('classes/(:segment)', 'ClassController::update/$1');
        $routes->delete('classes/(:segment)', 'ClassController::delete/$1');

        $routes->post('fees', 'FeeController::create');
        $routes->post('salaries/recalculate', 'SalaryController::recalculate');
        $routes->post('salaries/(:segment)/status', 'SalaryController::updateStatus/$1');

        $routes->post('enrollments/(:segment)/approve', 'EnrollmentController::approve/$1');
        $routes->post('enrollments/(:segment)/reject', 'EnrollmentController::reject/$1');

        $routes->put('settings/institute', 'SettingsController::updateInstitute');
        $routes->post('settings/institute', 'SettingsController::updateInstitute');
        $routes->post('settings/reset-demo', 'SettingsController::resetDemo');
    });
});
