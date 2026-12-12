import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  Award,
  Clock,
  AlertCircle,
  GraduationCap,
  Calendar,
  CheckCircle2
} from 'lucide-react';

export const StudentRemarksView: React.FC = () => {
  const { currentStudent, remarks } = useApp();
  if (!currentStudent) return null;
  const student = currentStudent;

  const studentRemarks = remarks.filter(r => r.studentId === student.id);

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'Academic':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Behavior':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Attendance':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Reminder':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Teacher Remarks & Academic Notes
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Progress remarks, behavioral notes, and teacher reminders for {student.firstName} {student.lastName} ({student.id})
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Remarks Logged</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {studentRemarks.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">From faculty members</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Academic Praise</p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-2 font-mono tabular-nums">
            {studentRemarks.filter(r => r.category === 'Academic').length}
          </p>
          <p className="text-xs text-emerald-700 mt-1">Strong coursework engagement</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Active Reminders</p>
          <p className="text-3xl font-extrabold text-purple-600 mt-2 font-mono tabular-nums">
            {studentRemarks.filter(r => r.category === 'Reminder').length}
          </p>
          <p className="text-xs text-purple-700 mt-1">Pending homework / prep</p>
        </div>
      </div>

      {/* Remarks Feed */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-sky-600" />
            Faculty Remarks Log
          </h3>
          <span className="text-xs text-slate-400">Parental Feedback Channel</span>
        </div>

        <div className="divide-y divide-slate-100">
          {studentRemarks.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              No remarks logged by teachers for this student yet.
            </div>
          ) : (
            studentRemarks.map(item => (
              <div key={item.id} className="p-5 hover:bg-slate-50/70 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-xs shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.teacherName}</h4>
                      <p className="text-[11px] text-sky-700 font-semibold">{item.subject}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getCategoryBadge(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {item.date}
                    </span>
                  </div>
                </div>

                <div className="pl-10 text-xs text-slate-700 bg-slate-50/60 p-3 rounded-xl border border-slate-100 leading-relaxed">
                  "{item.remark}"
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
