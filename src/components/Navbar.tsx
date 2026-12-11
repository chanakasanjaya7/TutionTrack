import React from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  LogOut,
  User,
  BookOpen,
  ShieldCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activePortal,
    setActivePortal,
    openLogin,
    isAdminAuthenticated,
    isTeacherAuthenticated,
    isStudentAuthenticated,
    logoutAdmin,
    currentStudent,
    logoutStudent,
    currentTeacher,
    logoutTeacher
  } = useApp();

  return (
    <>
      {/* Portal Role Switcher Bar - Clean & Professional */}
      <div className="bg-slate-900 text-slate-300 text-xs px-6 py-1.5 flex flex-wrap items-center justify-between border-b border-slate-800 gap-2 print:hidden">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-400">Portal View:</span>
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg">
            <button
              onClick={() => setActivePortal('public')}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                activePortal === 'public'
                  ? 'bg-[#2388dc] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Public Website
            </button>
            <button
              onClick={() => {
                if (isStudentAuthenticated) {
                  setActivePortal('student');
                } else {
                  openLogin('student');
                }
              }}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                activePortal === 'student'
                  ? 'bg-[#2388dc] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Parent & Student Portal
            </button>
            <button
              onClick={() => {
                if (isTeacherAuthenticated) {
                  setActivePortal('teacher');
                } else {
                  openLogin('teacher');
                }
              }}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                activePortal === 'teacher'
                  ? 'bg-[#2388dc] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Teacher Portal
            </button>
            <button
              onClick={() => {
                if (isAdminAuthenticated) {
                  setActivePortal('admin');
                } else {
                  setActivePortal('admin-login');
                }
              }}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                activePortal === 'admin' || activePortal === 'admin-login'
                  ? 'bg-[#2388dc] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Admin Portal
            </button>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-400">
          <span>Sudarshi Institute Management System</span>
        </div>
      </div>

      {/* Main Top Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-2.5 flex items-center justify-between shadow-2xs print:hidden sticky top-0 z-40">
        {/* Left: Brand Lockup */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActivePortal('public')}
            className="flex items-center gap-2 text-left group"
          >
            <div className="text-slate-900 group-hover:text-sky-600 transition-colors">
              <GraduationCap className="w-7 h-7 stroke-[2.2]" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-xl text-slate-900 tracking-tight">
                TuitionTrack
              </span>
            </div>
          </button>
        </div>

        {/* Right Portal Zone */}
        <div className="flex items-center gap-4 text-xs font-medium">
          {activePortal === 'admin' && isAdminAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-sky-600" />
                <span className="font-semibold text-slate-800">Admin User</span>
              </div>
              <button
                onClick={logoutAdmin}
                className="px-3 py-1 text-slate-600 hover:text-red-600 border border-slate-300 rounded-md hover:border-red-300 transition-colors flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : activePortal === 'teacher' && isTeacherAuthenticated && currentTeacher ? (
            <div className="flex items-center gap-3">
              <span className="text-slate-500 font-normal hidden sm:inline">Teacher Portal</span>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-slate-800">{currentTeacher.title || currentTeacher.name}</span>
              </div>
              <button
                onClick={logoutTeacher}
                className="px-3 py-1 text-slate-600 hover:text-red-600 border border-slate-300 rounded-md hover:border-red-300 transition-colors flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : activePortal === 'student' && isStudentAuthenticated && currentStudent ? (
            <div className="flex items-center gap-3">
              <span className="text-slate-500 font-normal hidden sm:inline">Parent/Student Portal</span>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                <div className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span className="font-semibold text-slate-800">
                  {currentStudent.firstName} {currentStudent.lastName}
                </span>
              </div>
              <button
                onClick={logoutStudent}
                className="px-3 py-1 text-slate-600 hover:text-red-600 border border-slate-300 rounded-md hover:border-red-300 transition-colors flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-5 text-slate-600 font-medium">
                <a href="#about" className="hover:text-sky-600 transition-colors">About Institute</a>
                <a href="#classes" className="hover:text-sky-600 transition-colors">Classes & Timetable</a>
                <a href="#teachers" className="hover:text-sky-600 transition-colors">Faculty</a>
                <a href="#notices" className="hover:text-sky-600 transition-colors">Notice Board</a>
              </nav>

              <button
                onClick={() => openLogin('student')}
                className="px-4 py-1.5 bg-[#2388dc] hover:bg-[#1a74c0] text-white rounded-lg font-semibold flex items-center gap-1.5 shadow-2xs transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                Login
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
