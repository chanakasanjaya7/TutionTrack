import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { QrCode, CheckCircle2, UserCheck, AlertCircle, ScanBarcode } from 'lucide-react';

export const AdminScannerView: React.FC = () => {
  const { students, classes, markAttendance } = useApp();
  const [scanInput, setScanInput] = useState('');
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id || 'CLS001');
  const [lastScanned, setLastScanned] = useState<{ studentName: string; studentId: string; time: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = scanInput.trim();
    if (!query) return;

    const student = students.find(
      s => s.id.toLowerCase() === query.toLowerCase() ||
           s.barcode.toLowerCase() === query.toLowerCase() ||
           s.studentPhone.replace(/\s+/g, '') === query.replace(/\s+/g, '')
    );

    if (student) {
      markAttendance(student.id, selectedClassId, 'Present');
      setLastScanned({
        studentName: `${student.firstName} ${student.lastName}`,
        studentId: student.id,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      });
      setErrorMsg('');
      setScanInput('');
    } else {
      setErrorMsg(`Student ID "${query}" not found in institute records!`);
      setLastScanned(null);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Live Barcode / QR Student Attendance Kiosk</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Scan student ID cards or enter student barcode at the institute entrance for instant attendance logging
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl mx-auto flex items-center justify-center border border-emerald-200 shadow-inner">
          <ScanBarcode className="w-10 h-10 animate-pulse" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">Ready to Scan Student Barcode</h3>
          <p className="text-xs text-slate-500 mt-1">Place scanner in USB mode or type student ID/barcode below</p>
        </div>

        <div className="max-w-md mx-auto space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 text-left mb-1">Select Target Class for Attendance:</label>
            <select
              value={selectedClassId}
              onChange={e => setSelectedClassId(e.target.value)}
              className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg p-2.5"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>
                  {c.grade} - {c.subject} ({c.day} {c.startTime})
                </option>
              ))}
            </select>
          </div>

          <form onSubmit={handleScanSubmit} className="flex gap-2">
            <input
              type="text"
              value={scanInput}
              onChange={e => setScanInput(e.target.value)}
              placeholder="Scan or type Student ID (e.g. STU2025001)..."
              autoFocus
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#1e824c] hover:bg-[#156d3e] text-white font-bold text-xs rounded-xl shadow-2xs transition-colors"
            >
              Log Entry
            </button>
          </form>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold flex items-center justify-center gap-2 max-w-md mx-auto">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            {errorMsg}
          </div>
        )}

        {lastScanned && (
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 space-y-2 max-w-md mx-auto animate-fade-in">
            <div className="flex items-center justify-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Attendance Logged Successfully!
            </div>
            <div className="text-xs space-y-0.5 font-medium">
              <p><span className="text-slate-500">Student:</span> <strong className="text-slate-900">{lastScanned.studentName}</strong> ({lastScanned.studentId})</p>
              <p><span className="text-slate-500">Time Recorded:</span> <span className="font-mono text-emerald-700 font-bold">{lastScanned.time}</span></p>
            </div>
          </div>
        )}
      </div>

      {/* Quick Sample IDs for Testing */}
      <div className="bg-slate-100 rounded-xl p-4 text-xs text-slate-600 flex items-center justify-between">
        <span className="font-semibold">Quick Test Student IDs:</span>
        <div className="flex gap-2 font-mono">
          {students.slice(0, 4).map(s => (
            <button
              key={s.id}
              onClick={() => {
                setScanInput(s.id);
              }}
              className="px-2 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 font-bold text-sky-700"
            >
              {s.id} ({s.firstName})
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
