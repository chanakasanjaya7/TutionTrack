import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileSpreadsheet,
  Printer,
  Download,
  TrendingUp,
  Banknote,
  Users,
  CheckCircle2
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { students, fees, attendance, classes, institute } = useApp();

  const totalFeeRevenue = fees
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const pendingFeeTotal = fees
    .filter(f => f.status === 'Pending')
    .reduce((sum, f) => sum + f.amount, 0);

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Receipt No,Student Name,Student ID,Grade,Month,Amount,Status,Date']
        .concat(
          fees.map(
            f =>
              `"${f.id}","${f.studentName}","${f.studentId}","${f.grade}","${f.month}","${f.amount}","${f.status}","${f.date}"`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Sudarshi_Tuition_Fee_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Academic & Financial Reports
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit logs, fee reconciliation, and student attendance statistics
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            Print Report
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Monthly Revenue (October 2025)</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            LKR {totalFeeRevenue.toLocaleString()}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> 98.4% Collection Health
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Pending Receivables</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-2 font-mono tabular-nums">
            LKR {pendingFeeTotal.toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Pending student payments</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Average Institute Attendance</p>
          <p className="text-3xl font-extrabold text-sky-700 mt-2 font-mono tabular-nums">
            94.2%
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Across all grades and batches</p>
        </div>
      </div>

      {/* Detailed Analysis Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5">
          <h3 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-sky-600" />
            Student Enrollment by Grade
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { grade: 'Grade 9', count: 42, pct: '17%' },
              { grade: 'Grade 10', count: 78, pct: '32%' },
              { grade: 'Grade 11 (O/L)', count: 65, pct: '26%' },
              { grade: 'Grade 12 (A/L)', count: 35, pct: '14%' },
              { grade: 'Grade 13 (A/L)', count: 25, pct: '11%' }
            ].map(item => (
              <div key={item.grade} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
                <span className="font-semibold text-slate-800">{item.grade}</span>
                <div className="flex items-center gap-3">
                  <span className="text-slate-500 font-mono">{item.count} Students</span>
                  <span className="font-mono font-bold text-sky-700 w-10 text-right">{item.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Distribution */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5">
          <h3 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
            <Banknote className="w-4 h-4 text-emerald-600" />
            Payment Channel Breakdown
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { mode: 'Cash Counter (Sudarshi Desk)', count: '55%', amount: 'LKR 46,750' },
              { mode: 'Credit / Debit Card Counter', count: '25%', amount: 'LKR 21,250' },
              { mode: 'Online / Bank Direct Transfer', count: '20%', amount: 'LKR 17,000' }
            ].map(item => (
              <div key={item.mode} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
                <span className="font-semibold text-slate-800">{item.mode}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-900">{item.amount}</span>
                  <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
