import React from 'react';
import { useApp } from '../context/AppContext';
import { Printer, X, CheckCircle, ShieldCheck } from 'lucide-react';

export const FeeReceiptModal: React.FC = () => {
  const { selectedReceipt, setSelectedReceipt, institute } = useApp();

  if (!selectedReceipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 print:p-0 print:bg-white">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 print:border-none print:shadow-none">
        {/* Header Bar */}
        <div className="bg-[#2388dc] text-white px-6 py-4 flex items-center justify-between print:bg-transparent print:text-slate-900 print:border-b">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="font-bold text-lg">Official Tuition Fee Receipt</h3>
          </div>
          <button
            onClick={() => setSelectedReceipt(null)}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors print:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Content */}
        <div className="p-6 space-y-5">
          {/* Institute Details */}
          <div className="text-center pb-4 border-b border-slate-200">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{institute.name}</h2>
            <p className="text-xs text-slate-500 font-medium">{institute.tagline}</p>
            <p className="text-xs text-slate-500 mt-1">{institute.address} | Tel: {institute.phone}</p>
          </div>

          {/* Receipt Meta */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <div>
              <span className="text-slate-500 block">Receipt Number:</span>
              <span className="font-mono font-bold text-slate-800 text-sm">{selectedReceipt.id}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block">Date of Payment:</span>
              <span className="font-bold text-slate-800">{selectedReceipt.date}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Student ID:</span>
              <span className="font-mono font-bold text-sky-700">{selectedReceipt.studentId}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block">Student Name:</span>
              <span className="font-bold text-slate-800">{selectedReceipt.studentName}</span>
            </div>
          </div>

          {/* Details Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/80 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Grade</th>
                  <th className="py-2.5 px-3 text-right">Amount (LKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3 px-3">
                    <span className="font-semibold block text-slate-800">Monthly Tuition Fee</span>
                    <span className="text-[11px] text-slate-500">Period: {selectedReceipt.month}</span>
                  </td>
                  <td className="py-3 px-3 font-medium">{selectedReceipt.grade}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold tabular-nums">
                    {selectedReceipt.amount.toLocaleString()}.00
                  </td>
                </tr>
                <tr className="bg-slate-50/70 font-semibold">
                  <td colSpan={2} className="py-2.5 px-3 text-slate-700">Payment Method:</td>
                  <td className="py-2.5 px-3 text-right text-slate-800">{selectedReceipt.paymentMethod}</td>
                </tr>
                <tr className="bg-sky-50/60 font-bold text-sm text-sky-950">
                  <td colSpan={2} className="py-3 px-3">Total Paid:</td>
                  <td className="py-3 px-3 text-right font-mono text-base text-sky-700 tabular-nums">
                    LKR {selectedReceipt.amount.toLocaleString()}.00
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Verification Badge & Signatures */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-medium">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Status: Verified Paid</span>
            </div>
            <div className="text-right text-xs text-slate-500">
              <div className="h-9 border-b border-dashed border-slate-300 w-32 ml-auto mb-1"></div>
              <span>Authorized Signature</span>
            </div>
          </div>

          <p className="text-[10px] text-center text-slate-400 italic pt-2">
            This is an electronically generated official receipt from {institute.name} TuitionTrack Portal.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-end gap-3 print:hidden">
          <button
            onClick={() => setSelectedReceipt(null)}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#2388dc] hover:bg-[#1a74c0] rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};
