import React from 'react';
import { useApp } from '../../context/AppContext';
import { LogOut, Bell, Calendar, ChevronRight } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const {
    stats,
    setAdminTab,
    logoutAdmin,
    notifications,
    classes
  } = useApp();

  const upcomingClasses = classes.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Top Header Bar inside Main View matching screenshot */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Academic Year 2025 &middot; Sudarshi Institute Management</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-700 font-medium">Welcome, Admin</span>
          <button
            onClick={logoutAdmin}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-red-600 bg-white border border-slate-300 rounded-lg shadow-2xs hover:border-red-300 hover:bg-red-50/50 transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* 4 Colored Stat Cards matching screenshot layout and palette */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Students (Vibrant Blue) */}
        <div
          onClick={() => setAdminTab('manage-students')}
          className="bg-[#1877f2] text-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden"
        >
          <p className="text-sm font-medium text-blue-100">Total Students</p>
          <p className="text-3xl sm:text-4xl font-extrabold mt-2 font-mono tabular-nums">
            {stats.totalStudents}
          </p>
          <div className="mt-2 flex items-center text-[11px] text-blue-100/90 font-medium">
            <span>View Student Directory</span>
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>

        {/* Card 2: Today's Attendance (Forest Green) */}
        <div
          onClick={() => setAdminTab('attendance')}
          className="bg-[#1e824c] text-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden"
        >
          <p className="text-sm font-medium text-emerald-100">Today's Attendance</p>
          <p className="text-3xl sm:text-4xl font-extrabold mt-2 font-mono tabular-nums">
            {stats.todayAttendance}
          </p>
          <div className="mt-2 flex items-center text-[11px] text-emerald-100/90 font-medium">
            <span>Mark / View Today's Attendance</span>
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>

        {/* Card 3: Pending Fees (Amber / Yellow) */}
        <div
          onClick={() => setAdminTab('fee-management')}
          className="bg-[#f5a623] text-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden"
        >
          <p className="text-sm font-medium text-amber-50">Pending Fees</p>
          <p className="text-3xl sm:text-4xl font-extrabold mt-2 font-mono tabular-nums">
            {stats.pendingFees}
          </p>
          <div className="mt-2 flex items-center text-[11px] text-amber-50/90 font-medium">
            <span>Manage Fee Collections</span>
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>

        {/* Card 4: Active Classes (Cyan) */}
        <div
          onClick={() => setAdminTab('classes')}
          className="bg-[#00bcd4] text-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden"
        >
          <p className="text-sm font-medium text-cyan-50">Active Classes</p>
          <p className="text-3xl sm:text-4xl font-extrabold mt-2 font-mono tabular-nums">
            {stats.activeClasses}
          </p>
          <div className="mt-2 flex items-center text-[11px] text-cyan-50/90 font-medium">
            <span>Browse Active Schedules</span>
            <ChevronRight className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>
      </div>

      {/* Quick Actions Buttons Row matching screenshot */}
      <div className="space-y-2.5">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight">Quick Actions</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setAdminTab('student-registration')}
            className="px-4 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Reg Student
          </button>
          <button
            onClick={() => setAdminTab('attendance')}
            className="px-4 py-2.5 bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Mark Attendance
          </button>
          <button
            onClick={() => setAdminTab('fee-management')}
            className="px-4 py-2.5 bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Record Fee
          </button>
          <button
            onClick={() => setAdminTab('classes')}
            className="px-4 py-2.5 bg-[#0891b2] hover:bg-[#0e7490] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Add Class
          </button>
          <button
            onClick={() => setAdminTab('notifications')}
            className="px-4 py-2.5 bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Send Notification
          </button>
          <button
            onClick={() => setAdminTab('reports')}
            className="px-4 py-2.5 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Two Column Grid: Recent Notifications & Upcoming Classes matching screenshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        {/* Recent Notifications Card */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-sky-600" />
              Recent Notifications
            </h3>
            <button
              onClick={() => setAdminTab('notifications')}
              className="text-xs text-sky-600 hover:text-sky-700 font-semibold"
            >
              View All
            </button>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {notifications.slice(0, 4).map(n => (
              <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors">
                <p className="font-semibold text-slate-800">{n.title}</p>
                <p className="text-slate-500 text-[11px] mt-0.5">{n.message}</p>
                <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                  <span>{n.date}</span>
                  <span>&middot;</span>
                  <span className="capitalize text-slate-500">Target: {n.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Classes Card */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              Upcoming Classes
            </h3>
            <button
              onClick={() => setAdminTab('classes')}
              className="text-xs text-sky-600 hover:text-sky-700 font-semibold"
            >
              Full Timetable
            </button>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {upcomingClasses.map((cls, idx) => (
              <div key={cls.id || idx} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800">
                    {cls.grade} {cls.subject}
                  </p>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Teacher: {cls.teacherName} &middot; Room: {cls.room}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 bg-sky-50 text-sky-700 font-mono font-semibold rounded text-[11px]">
                    {cls.startTime}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">{cls.day}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
