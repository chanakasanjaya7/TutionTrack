import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Calendar,
  Clock,
  Bell,
  Receipt,
  CalendarDays,
  User,
  CheckCircle2,
  Banknote,
  BookOpen,
  MessageSquare
} from 'lucide-react';

export const StudentDashboardView: React.FC = () => {
  const { currentStudent, fees, setSelectedReceipt, setStudentTab } = useApp();

  if (!currentStudent) return null;
  const student = currentStudent;

  // Find latest paid fee (or latest fee record)
  const studentFee =
    fees.find(f => f.studentId === student.id && f.status === 'Paid') ||
    fees.find(f => f.studentId === student.id) ||
    null;

  const handleOpenReceipt = () => {
    if (studentFee) {
      setSelectedReceipt(studentFee);
    } else {
      setStudentTab('fee-status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner matching screenshot image_ec7bf1ac.png */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <GraduationCap className="w-8 h-8 text-slate-900 stroke-[2.2]" />
          Parent/Student Dashboard
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Welcome to Sudarshi Institute
        </p>
      </div>

      {/* 4 Cards Grid matching screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Student Card (Blue with avatar) */}
        <div className="bg-[#2388dc] text-white p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0 border border-white/30">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-extrabold text-white truncate">
              {student.firstName} {student.lastName}
            </h2>
            <p className="text-xs text-sky-100 font-medium">
              {student.grade} - {student.stream || 'Science Stream'}
            </p>
            <p className="text-[11px] text-sky-100/90 font-mono mt-1">
              Student ID: {student.id}
            </p>
          </div>
        </div>

        {/* Card 2: Attendance Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <div className="p-1 rounded bg-sky-50 text-sky-600">
              <CheckCircle2 className="w-4 h-4 text-sky-600" />
            </div>
            <span>Attendance</span>
          </div>
          <div className="my-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-[#16a34a] font-mono tabular-nums">
              94%
            </p>
          </div>
          <p className="text-xs text-slate-400">This Month</p>
        </div>

        {/* Card 3: Fee Status Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <div className="p-1 rounded bg-emerald-50 text-emerald-600">
              <Banknote className="w-4 h-4 text-emerald-600" />
            </div>
            <span>Fee Status</span>
          </div>
          <div className="my-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-[#16a34a] tracking-tight">
              Paid
            </p>
          </div>
          <p className="text-xs text-slate-400">October 2025</p>
        </div>

        {/* Card 4: Subjects Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <div className="p-1 rounded bg-cyan-50 text-cyan-600">
              <BookOpen className="w-4 h-4 text-cyan-600" />
            </div>
            <span>Subjects</span>
          </div>
          <div className="my-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono tabular-nums">
              {student.subjects?.length || 6}
            </p>
          </div>
          <p className="text-xs text-slate-400">Registered</p>
        </div>
      </div>

      {/* Two Column Grid matching screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1: Today's Classes */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Calendar className="w-5 h-5 text-slate-700" />
            <h3 className="font-extrabold text-slate-900 text-base">Today's Classes</h3>
          </div>

          <div className="space-y-4">
            {/* Class 1: Mathematics */}
            <div className="p-4 rounded-xl border-l-4 border-l-sky-500 bg-sky-50/40 border border-slate-200/60 flex items-start justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Mathematics</h4>
                <p className="text-xs text-slate-500 mt-0.5">Mr. Perera</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium mt-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>10:00 AM - 11:30 AM</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#0284c7] text-white shadow-2xs">
                Ongoing
              </span>
            </div>

            {/* Class 2: Science */}
            <div className="p-4 rounded-xl border border-slate-200/70 bg-white flex items-start justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Science</h4>
                <p className="text-xs text-slate-500 mt-0.5">Dr. Silva</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium mt-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>2:00 PM - 3:30 PM</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#16a34a] text-white shadow-2xs">
                Upcoming
              </span>
            </div>

            {/* Class 3: English */}
            <div className="p-4 rounded-xl border border-slate-200/70 bg-white flex items-start justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">English</h4>
                <p className="text-xs text-slate-500 mt-0.5">Ms. Fernando</p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#16a34a] text-white shadow-2xs">
                Upcoming
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Notifications & Quick Actions matching screenshot */}
        <div className="space-y-6">
          {/* Notifications Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Bell className="w-5 h-5 text-slate-700" />
              <h3 className="font-extrabold text-slate-900 text-base">Notifications</h3>
            </div>

            <div className="space-y-3">
              {/* Fee Reminder Notification (orange left border in screenshot) */}
              <div className="p-4 rounded-xl border-l-4 border-l-amber-500 bg-amber-50/30 border border-slate-200/60">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-800">Fee Reminder</span>
                  <span className="text-slate-400 text-[11px]">Today</span>
                </div>
                <p className="text-xs text-slate-700 mt-1">
                  November tuition fee is due on 25th October 2025.
                </p>
              </div>

              {/* Class Update Notification (cyan left border in screenshot) */}
              <div className="p-4 rounded-xl border-l-4 border-l-cyan-500 bg-cyan-50/30 border border-slate-200/60">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-cyan-800">Class Update</span>
                  <span className="text-slate-400 text-[11px]">Yesterday</span>
                </div>
                <p className="text-xs text-slate-700 mt-1">
                  Science class on Friday will start 30 minutes early.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions matching screenshot */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-amber-500 font-bold">⚡</span>
              <h3 className="font-extrabold text-slate-900 text-base">Quick Actions</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {/* Fee Receipt Button (green outline in screenshot) */}
              <button
                onClick={handleOpenReceipt}
                className="py-2.5 px-3 border border-emerald-500 text-emerald-700 hover:bg-emerald-50 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <Receipt className="w-4 h-4 text-emerald-600" />
                Fee Receipt
              </button>

              {/* Full Schedule Button (cyan outline in screenshot) */}
              <button
                onClick={() => setStudentTab('schedule')}
                className="py-2.5 px-3 border border-cyan-500 text-cyan-700 hover:bg-cyan-50 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <CalendarDays className="w-4 h-4 text-cyan-600" />
                Full Schedule
              </button>
            </div>
          </div>

          {/* Teacher Remarks Card - Key Proposal Feature */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-slate-900 text-base">Latest Teacher Remark</h3>
              </div>
              <button
                onClick={() => setStudentTab('remarks')}
                className="text-xs text-sky-600 hover:text-sky-700 font-semibold"
              >
                View All
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Mr. Sunil Perera &middot; Mathematics</span>
                <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full font-semibold">Academic</span>
              </div>
              <p className="text-slate-600 leading-relaxed italic">
                "Dilshan demonstrates strong conceptual clarity in Algebra and Geometry. Continue daily theorem practice."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
