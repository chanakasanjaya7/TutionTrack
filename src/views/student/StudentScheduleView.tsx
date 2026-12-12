import React from 'react';
import { useApp } from '../../context/AppContext';
import { CalendarDays, Clock, MapPin, GraduationCap } from 'lucide-react';

export const StudentScheduleView: React.FC = () => {
  const { currentStudent, classes } = useApp();
  if (!currentStudent) return null;
  const student = currentStudent;

  // Filter classes matching student's grade
  const schedule = classes.filter(c => c.grade === student.grade);

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Class Schedule & Timetable
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Weekly timetable for {student.grade} ({student.stream || 'Science Stream'})
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {schedule.map(cls => (
          <div
            key={cls.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700">
                  {cls.day}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-500">
                  {cls.room}
                </span>
              </div>

              <h3 className="font-extrabold text-slate-900 text-lg">{cls.subject}</h3>
              <p className="text-xs text-slate-600 font-medium mt-1 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-sky-600" />
                Lecturer: {cls.teacherName}
              </p>

              <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 text-xs text-slate-700">
                <Clock className="w-4 h-4 text-sky-600" />
                <span className="font-mono font-semibold">{cls.startTime} - {cls.endTime}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400">Monthly Tuition:</span>
              <span className="font-mono font-bold text-slate-800">LKR {cls.monthlyFee.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
