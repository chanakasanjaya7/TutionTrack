import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Users,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  ArrowRight,
  Lock,
  Phone,
  Mail,
  Award,
  Sparkles
} from 'lucide-react';

export const PublicWebsite: React.FC = () => {
  const {
    institute,
    classes,
    teachers,
    notifications,
    setActivePortal,
    openLogin,
    isAdminAuthenticated,
    isTeacherAuthenticated,
    isStudentAuthenticated
  } = useApp();

  const [selectedGradeFilter, setSelectedGradeFilter] = useState('All');

  const filteredClasses = classes.filter(
    c => selectedGradeFilter === 'All' || c.grade === selectedGradeFilter
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a6db3] via-[#2388dc] to-[#125895] text-white overflow-hidden py-16 sm:py-24 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-sky-100 border border-white/20">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Sri Lanka's Premier Tuition Institute &middot; Nugegoda</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Shaping Academic Excellence at {institute.name}
            </h1>

            <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-xl">
              Dedicated O/L and A/L tuition classes guided by elite lecturers. Empowered with
              real-time student attendance tracking, transparent fee receipts, and our modern TuitionTrack student portal.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#classes"
                className="px-5 py-3 bg-white text-[#2388dc] hover:bg-sky-50 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Browse Class Timetable
              </a>
              <a
                href="#teachers"
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition-all flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                Meet Our Faculty
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono">245+</p>
                <p className="text-xs text-sky-200">Enrolled Students</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono">15+</p>
                <p className="text-xs text-sky-200">Active Classes</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono">94%</p>
                <p className="text-xs text-sky-200">Avg Attendance</p>
              </div>
            </div>
          </div>

          {/* Portal Login Gateway Card on Public Site */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-2xl p-7 text-slate-800 border border-slate-100 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                  <GraduationCap className="w-7 h-7 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Institute Portal Access</h3>
                  <p className="text-xs text-slate-500">Student, Teacher & Admin Login Gateway</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Access your portal to view attendance, exam marks, timetables, fee statuses, and teacher remarks.
                </p>

                <button
                  onClick={() => setActivePortal('login')}
                  className="w-full py-3.5 px-4 bg-[#2388dc] hover:bg-[#1a74c0] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Proceed to Login Page &rarr;
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                <div className="p-2 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Student</p>
                  <p className="text-xs font-mono font-bold text-sky-700 mt-0.5">ID / Phone</p>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Teacher</p>
                  <p className="text-xs font-mono font-bold text-emerald-700 mt-0.5">Teacher ID</p>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Admin</p>
                  <p className="text-xs font-mono font-bold text-slate-900 mt-0.5">Credentials</p>
                </div>
              </div>

              <div className="pt-1 text-[11px] text-slate-400 text-center">
                TuitionTrack Secure Authentication System
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes & Timetable Section */}
      <section id="classes" className="py-16 px-6 max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
              Weekly Timetable
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Active Tuition Classes
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Experienced teaching panel for Grade 9, 10, O/L, and Advanced Level streams
            </p>
          </div>

          {/* Grade filter */}
          <div className="flex flex-wrap gap-1.5 bg-slate-200/80 p-1 rounded-xl text-xs font-medium self-start sm:self-auto">
            {['All', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12 (A/L)', 'Grade 13 (A/L)'].map(g => (
              <button
                key={g}
                onClick={() => setSelectedGradeFilter(g)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedGradeFilter === g
                    ? 'bg-white text-slate-900 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredClasses.map(cls => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700">
                    {cls.grade}
                  </span>
                  <span className="text-xs text-slate-400 font-mono font-semibold">{cls.room}</span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-lg">{cls.subject}</h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">Lecturer: {cls.teacherName}</p>

                <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-xs text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      {cls.day}
                    </span>
                    <span className="font-mono text-slate-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {cls.startTime} - {cls.endTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Monthly Fee:</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    LKR {cls.monthlyFee.toLocaleString()}/mo
                  </span>
                </div>
                <button
                  onClick={() => {
                    if (isStudentAuthenticated) {
                      setActivePortal('student');
                    } else {
                      openLogin('student');
                    }
                  }}
                  className="px-3 py-1.5 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors flex items-center gap-1"
                >
                  Enroll / View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers / Faculty Section */}
      <section id="teachers" className="py-16 px-6 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
              Expert Educators
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Distinguished Faculty Members
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Top educators with decades of combined teaching excellence producing national ranks
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teachers.slice(0, 4).map(teacher => (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 text-center flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xl mx-auto mb-3 border border-sky-200">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{teacher.name}</h3>
                  <p className="text-xs font-semibold text-sky-700 mt-0.5">{teacher.subject}</p>
                  <p className="text-[11px] text-slate-500 mt-2 line-clamp-2">{teacher.qualification}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                  <span>Grades: {teacher.grades.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Board Section */}
      <section id="notices" className="py-16 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
            Latest Announcements
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Institute Notice Board
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Stay updated with class schedules, revisions, and exam notifications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {notifications.slice(0, 3).map(n => (
            <div
              key={n.id}
              className={`p-5 rounded-2xl border shadow-2xs flex flex-col justify-between ${
                n.type === 'alert'
                  ? 'bg-rose-50/50 border-rose-200 text-rose-950'
                  : n.type === 'warning'
                  ? 'bg-amber-50/50 border-amber-200 text-amber-950'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500">
                    {n.type}
                  </span>
                  <span className="text-slate-400">{n.date}</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 mb-1">{n.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/50 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Target: {n.target}</span>
                <span className="font-semibold text-sky-700">Official Notice</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer & Secluded Dedicated Admin Entrance */}
      <footer className="mt-auto bg-slate-900 text-slate-300 py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white">
              <GraduationCap className="w-6 h-6 text-sky-400" />
              <span className="text-lg font-extrabold tracking-tight">TuitionTrack</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {institute.name} — Comprehensive class management system with automated attendance,
              fee management, and parent communication portal.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                {institute.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400" />
                {institute.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                {institute.email}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Student Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    if (isStudentAuthenticated) {
                      setActivePortal('student');
                    } else {
                      openLogin('student');
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Student & Parent Dashboard
                </button>
              </li>
              <li><a href="#classes" className="hover:text-white transition-colors">Class Timetable</a></li>
              <li><a href="#teachers" className="hover:text-white transition-colors">Faculty Directory</a></li>
              <li><a href="#notices" className="hover:text-white transition-colors">Announcements</a></li>
            </ul>
          </div>

          {/* Secluded Dedicated Admin Entrance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Staff Administration
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Restricted portal for authorized management staff and institute cashiers.
            </p>
            <button
              onClick={() => {
                if (isAdminAuthenticated) {
                  setActivePortal('admin');
                } else {
                  setActivePortal('admin-login');
                }
              }}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors w-full justify-center"
            >
              <Lock className="w-3.5 h-3.5 text-sky-400" />
              Dedicated Admin Gateway &rarr;
            </button>

            <button
              onClick={() => {
                if (isTeacherAuthenticated) {
                  setActivePortal('teacher');
                } else {
                  openLogin('teacher');
                }
              }}
              className="mt-2.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors w-full justify-center"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              Teacher & Faculty Portal &rarr;
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} {institute.name} &middot; TuitionTrack Class Management System</span>
          <span>Education & Academic Operations</span>
        </div>
      </footer>
    </div>
  );
};
