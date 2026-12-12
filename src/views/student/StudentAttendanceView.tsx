import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Calendar, Clock, AlertCircle } from 'lucide-react';

export const StudentAttendanceView: React.FC = () => {
  const { currentStudent, attendance } = useApp();
  if (!currentStudent) return null;
  const student = currentStudent;

  const studentRecords = attendance.filter(a => a.studentId === student.id);

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          My Attendance Records
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time check-in logs and monthly attendance percentage for {student.firstName} {student.lastName}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">October 2025 Attendance Rate</p>
          <p className="text-3xl sm:text-4xl font-extrabold text-[#16a34a] mt-2 font-mono tabular-nums">
            94%
          </p>
          <p className="text-xs text-emerald-600 font-medium mt-1">Excellent regular attendance</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Classes Attended</p>
          <p className="text-3xl sm:text-4xl font-extrabold text-sky-700 mt-2 font-mono tabular-nums">
            18
          </p>
          <p className="text-xs text-slate-400 mt-1">Present on schedule</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Late Arrivals</p>
          <p className="text-3xl sm:text-4xl font-extrabold text-amber-600 mt-2 font-mono tabular-nums">
            1
          </p>
          <p className="text-xs text-slate-400 mt-1">Traffic delay recorded</p>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-sky-600" />
            Class Check-in Log
          </h3>
          <span className="text-xs text-slate-400">Card & Biometric logs</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Class / Subject</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {studentRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400">
                    No individual records logged for today.
                  </td>
                </tr>
              ) : (
                studentRecords.map(rec => (
                  <tr key={rec.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-medium">{rec.date}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{rec.time}</td>
                    <td className="py-3 px-4 font-bold text-slate-800">{rec.className}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
