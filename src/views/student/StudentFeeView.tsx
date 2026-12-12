import React from 'react';
import { useApp } from '../../context/AppContext';
import { Banknote, Receipt, CheckCircle2, Clock, Printer } from 'lucide-react';

export const StudentFeeView: React.FC = () => {
  const { currentStudent, fees, setSelectedReceipt } = useApp();
  if (!currentStudent) return null;
  const student = currentStudent;

  const studentFees = fees.filter(f => f.studentId === student.id);

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Tuition Fee Status & Receipts
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Payment history, printable receipts, and invoice records for {student.firstName} {student.lastName}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Current Status</p>
          <p className="text-3xl font-extrabold text-[#16a34a] mt-2 tracking-tight">
            Paid
          </p>
          <p className="text-xs text-slate-400 mt-1">October 2025 fee settled</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Monthly Tuition</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            LKR {student.monthlyFee?.toLocaleString() || '8,500'}
          </p>
          <p className="text-xs text-slate-400 mt-1">For all 6 enrolled subjects</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Next Payment Due</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-2">
            25th Nov
          </p>
          <p className="text-xs text-amber-700 mt-1">November 2025 cycle</p>
        </div>
      </div>

      {/* Receipts Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-600" />
            Official Receipts & Payment Slips
          </h3>
          <span className="text-xs text-slate-400">Electronic verification</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt No</th>
                <th className="py-3 px-4">Period</th>
                <th className="py-3 px-4 text-right">Amount (LKR)</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {studentFees.map(fee => (
                <tr key={fee.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-sky-700">{fee.id}</td>
                  <td className="py-3 px-4 font-medium">{fee.month}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold tabular-nums">
                    {fee.amount.toLocaleString()}.00
                  </td>
                  <td className="py-3 px-4 text-slate-500">{fee.date}</td>
                  <td className="py-3 px-4">{fee.paymentMethod}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {fee.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedReceipt(fee)}
                      className="px-3 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 transition-colors inline-flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      View Official Receipt
                    </button>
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
