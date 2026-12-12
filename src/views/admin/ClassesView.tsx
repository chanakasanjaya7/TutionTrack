import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CalendarDays,
  PlusCircle,
  Clock,
  MapPin,
  Trash2,
  X,
  Filter
} from 'lucide-react';

export const ClassesView: React.FC = () => {
  const { classes, teachers, addClass, deleteClass } = useApp();
  const [selectedDay, setSelectedDay] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    subject: '',
    teacherName: 'Mr. Sunil Perera',
    grade: 'Grade 10',
    stream: 'Science Stream',
    day: 'Thursday' as any,
    startTime: '10:00 AM',
    endTime: '11:30 AM',
    room: 'Hall A-1',
    monthlyFee: 2500
  });

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject.trim()) return;

    addClass({
      subject: formData.subject.trim(),
      teacherId: 'TCH001',
      teacherName: formData.teacherName,
      grade: formData.grade,
      stream: formData.stream,
      day: formData.day,
      startTime: formData.startTime,
      endTime: formData.endTime,
      room: formData.room,
      monthlyFee: Number(formData.monthlyFee) || 2500,
      status: 'Active'
    });

    setIsModalOpen(false);
  };

  const filtered = classes.filter(c => selectedDay === 'All' || c.day === selectedDay);

  const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Class Management & Timetable
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Active tuition schedules, classroom allocations, and course fees
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Class
        </button>
      </div>

      {/* Day Filter Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-2 overflow-x-auto">
        <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
        <span className="text-xs text-slate-500 font-semibold shrink-0">Filter Day:</span>
        <div className="flex gap-1.5">
          {days.map(d => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedDay === d
                  ? 'bg-[#2388dc] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(cls => (
          <div
            key={cls.id}
            className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5 flex flex-col justify-between hover:shadow-md transition-shadow relative group"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-700 mb-1">
                    {cls.grade} &middot; {cls.stream || 'General'}
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-base">{cls.subject}</h3>
                  <p className="text-xs text-slate-600 mt-0.5 font-medium">Lecturer: {cls.teacherName}</p>
                </div>

                <button
                  onClick={() => {
                    if (confirm(`Delete class ${cls.subject}?`)) {
                      deleteClass(cls.id);
                    }
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-sky-600" />
                    {cls.day}
                  </span>
                  <span className="font-mono text-slate-700 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {cls.startTime} - {cls.endTime}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                  <span className="flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    {cls.room}
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    LKR {cls.monthlyFee.toLocaleString()}/mo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="font-mono text-slate-400">{cls.id}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                {cls.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Class Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="bg-[#2388dc] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Add New Tuition Class</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddClass} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subject Name *</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Combined Mathematics"
                  required
                  className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Teacher</label>
                  <select
                    value={formData.teacherName}
                    onChange={e => setFormData({ ...formData, teacherName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  >
                    {teachers.map(t => (
                      <option key={t.id} value={t.title}>
                        {t.title} ({t.subject})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Grade</label>
                  <select
                    value={formData.grade}
                    onChange={e => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  >
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12 (A/L)">Grade 12 (A/L)</option>
                    <option value="Grade 13 (A/L)">Grade 13 (A/L)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Day of Week</label>
                  <select
                    value={formData.day}
                    onChange={e => setFormData({ ...formData, day: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Hall / Lab</label>
                  <input
                    type="text"
                    value={formData.room}
                    onChange={e => setFormData({ ...formData, room: e.target.value })}
                    placeholder="e.g. Hall A-1"
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Start Time</label>
                  <input
                    type="text"
                    value={formData.startTime}
                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                    placeholder="10:00 AM"
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">End Time</label>
                  <input
                    type="text"
                    value={formData.endTime}
                    onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                    placeholder="11:30 AM"
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Fee (LKR)</label>
                  <input
                    type="number"
                    value={formData.monthlyFee}
                    onChange={e => setFormData({ ...formData, monthlyFee: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2388dc] text-white font-bold rounded-lg hover:bg-[#1a74c0]"
                >
                  Create Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
