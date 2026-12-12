import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import confetti from 'canvas-confetti';
import {
  Banknote,
  Receipt,
  Search,
  CheckCircle2,
  Clock,
  Printer,
  Send,
  PlusCircle,
  X
} from 'lucide-react';

export const FeeManagementView: React.FC = () => {
  const { fees, students, recordFee, setSelectedReceipt, addNotification, stats } = useApp();
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || 'STU2025001');
  const [month, setMonth] = useState('October 2025');
  const [amount, setAmount] = useState<number>(8500);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'Online / Bank Transfer'>('Cash');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Paid' | 'Pending'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  const handleStudentSelect = (id: string) => {
    setSelectedStudentId(id);
    const stu = students.find(s => s.id === id);
    if (stu) {
      setAmount(stu.monthlyFee || 5000);
    }
  };

  const handleCollectFee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    const newPayment = await recordFee({
      studentId: selectedStudent.id,
      studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
      grade: selectedStudent.grade,
      month,
      amount: Number(amount) || 5000,
      paymentMethod,
      status: 'Paid',
      collectedBy: 'Admin / Sudarshi Counter 1'
    });

    confetti({ particleCount: 50, spread: 60 });
    setSuccessBanner(`Payment of LKR ${newPayment.amount.toLocaleString()} recorded. Receipt: ${newPayment.id}`);
    setSelectedReceipt(newPayment);
    setTimeout(() => setSuccessBanner(null), 5000);
  };

  const handleSendReminder = () => {
    addNotification({
      title: 'Tuition Fee Due Reminder',
      message: `Tuition fees for the upcoming month are due by the 25th. Please visit the counter or settle online.`,
      type: 'alert',
      target: 'students'
    });
    alert('SMS & Portal reminder sent to all students with pending fees!');
  };

  const filteredFees = fees.filter(f => {
    const matchesFilter = filterStatus === 'All' || f.status === filterStatus;
    const matchesSearch =
      f.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalCollected = fees
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Fee Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Collect tuition fees, issue printed receipts, and manage student payment history
          </p>
        </div>

        <button
          onClick={handleSendReminder}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <Send className="w-4 h-4" />
          Send Fee Reminders (SMS/Portal)
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Collected This Month</p>
          <p className="text-3xl font-extrabold text-emerald-700 mt-2 font-mono tabular-nums">
            LKR {totalCollected.toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">October 2025 revenue</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Pending Fee Invoices</p>
          <p className="text-3xl font-extrabold text-amber-600 mt-2 font-mono tabular-nums">
            {stats.pendingFees}
          </p>
          <p className="text-[11px] text-amber-700 mt-1">Students awaiting settlement</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Transactions</p>
          <p className="text-3xl font-extrabold text-sky-700 mt-2 font-mono tabular-nums">
            {fees.length}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Receipts generated</p>
        </div>
      </div>

      {successBanner && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {successBanner}
          </span>
          <button
            onClick={() => setSuccessBanner(null)}
            className="text-emerald-600 hover:text-emerald-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Fee Collection Box */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="bg-[#2388dc] text-white px-5 py-3 flex items-center gap-2">
          <Banknote className="w-5 h-5" />
          <h2 className="font-bold text-sm">Record Fee Payment (Counter Collection)</h2>
        </div>

        <form onSubmit={handleCollectFee} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Student:
              </label>
              <select
                value={selectedStudentId}
                onChange={e => handleStudentSelect(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.id} - {s.firstName} {s.lastName} ({s.grade})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fee Month / Period:
              </label>
              <select
                value={month}
                onChange={e => setMonth(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="October 2025">October 2025</option>
                <option value="November 2025">November 2025</option>
                <option value="December 2025">December 2025</option>
                <option value="September 2025">September 2025</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Amount (LKR):
              </label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
                required
                className="w-full text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Payment Mode:
              </label>
              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value as any)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Cash">Cash (Counter)</option>
                <option value="Card">Credit / Debit Card</option>
                <option value="Online / Bank Transfer">Bank Transfer / Online</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end mt-4 pt-4 border-t border-slate-100 gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-2 transition-colors"
            >
              <Receipt className="w-4 h-4" />
              Collect Fee & Print Official Receipt
            </button>
          </div>
        </form>
      </div>

      {/* Fee History & Records Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm text-slate-800">Payment Ledger & Receipts</h3>
            <span className="text-xs text-slate-400">({filteredFees.length} records)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search receipts, student..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>

            <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-lg text-xs font-medium">
              <button
                onClick={() => setFilterStatus('All')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterStatus === 'All' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'text-slate-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('Paid')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterStatus === 'Paid' ? 'bg-white shadow-2xs text-emerald-800 font-bold' : 'text-slate-600'
                }`}
              >
                Paid
              </button>
              <button
                onClick={() => setFilterStatus('Pending')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterStatus === 'Pending' ? 'bg-white shadow-2xs text-amber-800 font-bold' : 'text-slate-600'
                }`}
              >
                Pending
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt No</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Period</th>
                <th className="py-3 px-4 text-right">Amount (LKR)</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredFees.map(fee => (
                <tr key={fee.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-sky-700">{fee.id}</td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{fee.studentName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{fee.studentId} &middot; {fee.grade}</p>
                  </td>
                  <td className="py-3 px-4 font-medium">{fee.month}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold tabular-nums">
                    {fee.amount.toLocaleString()}.00
                  </td>
                  <td className="py-3 px-4 text-slate-500">{fee.date}</td>
                  <td className="py-3 px-4">{fee.paymentMethod}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        fee.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {fee.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedReceipt(fee)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-sky-700 bg-sky-50 border border-sky-200 rounded-md hover:bg-sky-100 transition-colors inline-flex items-center gap-1"
                    >
                      <Receipt className="w-3 h-3" />
                      View Slip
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
