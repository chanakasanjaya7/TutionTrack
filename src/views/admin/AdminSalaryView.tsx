import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DollarSign, CheckCircle2, Clock, Users, Building2, FileText } from 'lucide-react';

export const AdminSalaryView: React.FC = () => {
  const { salaries, updateSalaryStatus, teachers, institute } = useApp();
  const [filterMonth, setFilterMonth] = useState('October 2025');

  const totalCollected = salaries.reduce((sum, s) => sum + s.totalCollected, 0);
  const totalCommission = salaries.reduce((sum, s) => sum + s.instituteCommission, 0);
  const totalPayouts = salaries.reduce((sum, s) => sum + s.netPayout, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Teacher Payroll & Revenue Sharing</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage monthly teacher income, institute commissions, and salary disbursements for {institute.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Month:</span>
          <select
            value={filterMonth}
            onChange={e => setFilterMonth(e.target.value)}
            className="text-xs font-semibold bg-white border border-slate-300 rounded-lg p-2"
          >
            <option value="October 2025">October 2025</option>
            <option value="September 2025">September 2025</option>
            <option value="August 2025">August 2025</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Student Collections</p>
            <h3 className="text-lg font-extrabold text-slate-900 font-mono mt-0.5">LKR {totalCollected.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Institute Revenue (20%)</p>
            <h3 className="text-lg font-extrabold text-sky-700 font-mono mt-0.5">LKR {totalCommission.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Teacher Net Payouts</p>
            <h3 className="text-lg font-extrabold text-slate-900 font-mono mt-0.5">LKR {totalPayouts.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Salaries Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800">Teacher Monthly Salary Ledger</h3>
          <span className="text-xs text-slate-400 font-mono">{salaries.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Teacher Name</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4 text-center">Active Students</th>
                <th className="py-3 px-4 text-right">Total Fees Collected</th>
                <th className="py-3 px-4 text-right">Institute Cut (20%)</th>
                <th className="py-3 px-4 text-right">Net Payout</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {salaries.map(sal => (
                <tr key={sal.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{sal.teacherName}</td>
                  <td className="py-3 px-4 font-medium text-slate-600">{sal.subject}</td>
                  <td className="py-3 px-4 text-center font-mono font-bold">{sal.activeStudentsCount}</td>
                  <td className="py-3 px-4 text-right font-mono text-slate-800">LKR {sal.totalCollected.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-mono text-sky-700">LKR {sal.instituteCommission.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">LKR {sal.netPayout.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    {sal.status === 'Paid' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3" /> Paid ({sal.payoutDate || 'Oct 25'})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                        <Clock className="w-3 h-3" /> Pending Disbursement
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {sal.status === 'Pending' ? (
                      <button
                        onClick={() => updateSalaryStatus(sal.id, 'Paid')}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded shadow-2xs transition-colors"
                      >
                        Approve Payout
                      </button>
                    ) : (
                      <button
                        onClick={() => updateSalaryStatus(sal.id, 'Pending')}
                        className="px-2.5 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200 font-semibold text-[11px] rounded transition-colors"
                      >
                        Mark Pending
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
