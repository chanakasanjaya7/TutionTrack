import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardCheck,
  QrCode,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Printer,
  Calendar,
  Users
} from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const { classes, students, attendance, markAttendance, stats } = useApp();
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || 'CLS001');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [scanMessage, setScanMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const currentClass = classes.find(c => c.id === selectedClassId);

  // Filter students enrolled in this grade or class
  const classStudents = students.filter(s => {
    if (!currentClass) return true;
    return s.grade === currentClass.grade;
  });

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const trimmed = barcodeInput.trim();
    const student = students.find(
      s => s.id.toLowerCase() === trimmed.toLowerCase() ||
           s.barcode.toLowerCase() === trimmed.toLowerCase() ||
           s.studentPhone.replace(/\s+/g, '') === trimmed
    );

    if (student) {
      markAttendance(student.id, selectedClassId, 'Present');
      setScanMessage({
        text: `Checked In: ${student.firstName} ${student.lastName} (${student.id}) marked Present!`,
        type: 'success'
      });
      setBarcodeInput('');
    } else {
      setScanMessage({
        text: `No student found with ID/Barcode: "${trimmed}"`,
        type: 'error'
      });
    }

    setTimeout(() => setScanMessage(null), 4000);
  };

  const isStudentPresent = (studentId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return attendance.find(
      a => a.studentId === studentId && a.classId === selectedClassId && a.date === today
    );
  };

  const handleManualMark = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    markAttendance(studentId, selectedClassId, status);
  };

  const handleMarkAllPresent = () => {
    classStudents.forEach(s => {
      markAttendance(s.id, selectedClassId, 'Present');
    });
    setScanMessage({
      text: `All ${classStudents.length} students marked present for ${currentClass?.subject || 'Class'}!`,
      type: 'success'
    });
    setTimeout(() => setScanMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Attendance Tracking
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            RFID card / Barcode scanning, manual register, and attendance percentage reports
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <Printer className="w-4 h-4 text-slate-600" />
          Print Attendance Sheet
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Today's Total Marked</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1 font-mono tabular-nums">
            {stats.todayAttendance}
          </p>
          <p className="text-[11px] text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> High student engagement
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Active Tuition Classes</p>
          <p className="text-2xl font-extrabold text-sky-700 mt-1 font-mono tabular-nums">
            {classes.length}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Conducted daily</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Selected Class Enrolled</p>
          <p className="text-2xl font-extrabold text-indigo-700 mt-1 font-mono tabular-nums">
            {classStudents.length}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">{currentClass?.grade}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Monthly Attendance Rate</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1 font-mono tabular-nums">
            94%
          </p>
          <p className="text-[11px] text-slate-400 mt-1">October 2025 Average</p>
        </div>
      </div>

      {/* Barcode Scanner & Class Selector Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Class Selection */}
        <div className="lg:col-span-5 bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            Select Class / Subject:
          </label>
          <select
            value={selectedClassId}
            onChange={e => setSelectedClassId(e.target.value)}
            className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.grade} - {c.subject} ({c.teacherName}) &middot; {c.day} {c.startTime}
              </option>
            ))}
          </select>
          {currentClass && (
            <div className="text-[11px] text-slate-500 flex items-center justify-between pt-1">
              <span>Hall: {currentClass.room}</span>
              <span>Time: {currentClass.startTime} - {currentClass.endTime}</span>
            </div>
          )}
        </div>

        {/* Barcode / RFID Input Box */}
        <div className="lg:col-span-7 bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-2">
          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <QrCode className="w-4 h-4 text-sky-600" />
            Barcode / Student ID Quick Scanner:
          </label>
          <form onSubmit={handleBarcodeSubmit} className="flex gap-2">
            <input
              type="text"
              value={barcodeInput}
              onChange={e => setBarcodeInput(e.target.value)}
              placeholder="Scan student card barcode or type ID (e.g. STU2025001)..."
              className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap shadow-2xs"
            >
              Check In
            </button>
          </form>

          {scanMessage && (
            <div
              className={`p-2 rounded-lg text-xs font-medium ${
                scanMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {scanMessage.text}
            </div>
          )}
        </div>
      </div>

      {/* Class Attendance Roll Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-emerald-600" />
              Class Roll Call: {currentClass?.grade} {currentClass?.subject}
            </h3>
            <p className="text-[11px] text-slate-500">Date: {new Date().toLocaleDateString('en-GB')}</p>
          </div>

          <button
            onClick={handleMarkAllPresent}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs transition-colors self-start sm:self-auto"
          >
            Mark All Present
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Student ID</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4 text-center">Status Today</th>
                <th className="py-3 px-4 text-right">Quick Mark Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {classStudents.map(student => {
                const record = isStudentPresent(student.id);
                const isPresent = record?.status === 'Present';
                const isLate = record?.status === 'Late';

                return (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {student.firstName} {student.lastName}
                    </td>
                    <td className="py-3 px-4 font-mono text-sky-700 font-semibold">
                      {student.id}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono">
                      {student.studentPhone || student.guardianPhone}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {isPresent ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" /> Present ({record?.time})
                        </span>
                      ) : isLate ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                          <Clock className="w-3 h-3" /> Late ({record?.time})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500">
                          Not Marked
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleManualMark(student.id, 'Present')}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                            isPresent
                              ? 'bg-emerald-600 text-white'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => handleManualMark(student.id, 'Late')}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                            isLate
                              ? 'bg-amber-600 text-white'
                              : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                          }`}
                        >
                          Late
                        </button>
                        <button
                          onClick={() => handleManualMark(student.id, 'Absent')}
                          className="px-2.5 py-1 rounded text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors"
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
