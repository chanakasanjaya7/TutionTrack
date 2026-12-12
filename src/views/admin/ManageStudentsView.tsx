import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import {
  Search,
  UserPlus,
  Filter,
  User,
  Trash2,
  CheckCircle,
  X,
  CreditCard,
  Printer,
  MessageSquare,
  Plus
} from 'lucide-react';

export const ManageStudentsView: React.FC = () => {
  const { students, deleteStudent, setAdminTab, institute, remarks, addRemark } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGradeFilter, setSelectedGradeFilter] = useState('All');
  const [showIdCard, setShowIdCard] = useState<Student | null>(null);
  const [showRemarksStudent, setShowRemarksStudent] = useState<Student | null>(null);
  const [newRemarkText, setNewRemarkText] = useState('');
  const [newRemarkCat, setNewRemarkCat] = useState<'Academic' | 'Behavior' | 'Attendance' | 'Reminder'>('Academic');

  const filtered = students.filter(s => {
    const matchesSearch =
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.studentPhone.includes(searchTerm) ||
      s.guardianPhone.includes(searchTerm);

    const matchesGrade = selectedGradeFilter === 'All' || s.grade === selectedGradeFilter;

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Manage Students
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Student directory, academic records, and identification cards
          </p>
        </div>

        <button
          onClick={() => setAdminTab('student-registration')}
          className="px-4 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Register New Student
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by name, ID (e.g. STU2025001), phone..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs text-slate-500 font-medium">Grade:</span>
          <select
            value={selectedGradeFilter}
            onChange={e => setSelectedGradeFilter(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
          >
            <option value="All">All Grades</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11 (O/L)</option>
            <option value="Grade 12 (A/L)">Grade 12 (A/L)</option>
            <option value="Grade 13 (A/L)">Grade 13 (A/L)</option>
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Student ID</th>
                <th className="py-3 px-4">Grade & Stream</th>
                <th className="py-3 px-4">Enrolled Subjects</th>
                <th className="py-3 px-4">Guardian Contact</th>
                <th className="py-3 px-4 text-right">Monthly Fee</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No students found matching your search.
                  </td>
                </tr>
              ) : (
                filtered.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                          {student.photoUrl ? (
                            <img src={student.photoUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <User className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{student.firstName} {student.lastName}</p>
                          <p className="text-[11px] text-slate-400">{student.gender} &middot; DOB: {student.dob}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded text-[11px]">
                        {student.id}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{student.grade}</p>
                      <p className="text-[11px] text-slate-500">{student.stream || 'General'}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-medium">
                        {student.subjects.length} Subjects
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{student.guardianName}</p>
                      <p className="text-[11px] text-slate-500 font-mono">{student.guardianPhone}</p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-slate-800">
                      LKR {student.monthlyFee.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {student.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setShowIdCard(student)}
                          title="View / Print Student ID Card"
                          className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                        >
                          <CreditCard className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setShowRemarksStudent(student)}
                          title="View / Add Teacher Remarks"
                          className="p-1.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
                              deleteStudent(student.id);
                            }
                          }}
                          title="Delete Student"
                          className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student ID Card Modal */}
      {showIdCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 print:p-0 print:bg-white">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full border border-slate-200 overflow-hidden print:border-none print:shadow-none">
            {/* Header */}
            <div className="bg-[#2388dc] text-white p-4 text-center relative">
              <button
                onClick={() => setShowIdCard(null)}
                className="absolute right-3 top-3 text-white/80 hover:text-white p-1 print:hidden"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="font-extrabold text-base tracking-wide uppercase">{institute.name}</h3>
              <p className="text-[10px] text-sky-100 font-medium">STUDENT IDENTITY CARD</p>
            </div>

            {/* Card Body */}
            <div className="p-6 text-center space-y-4">
              <div className="w-24 h-28 mx-auto rounded-xl border-2 border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                {showIdCard.photoUrl ? (
                  <img src={showIdCard.photoUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-12 h-12 text-slate-400" />
                )}
              </div>

              <div>
                <h4 className="font-bold text-lg text-slate-900">{showIdCard.firstName} {showIdCard.lastName}</h4>
                <p className="text-xs text-slate-500 font-medium">{showIdCard.grade} &middot; {showIdCard.stream || 'Science'}</p>
                <p className="font-mono font-bold text-sm text-sky-700 mt-1">{showIdCard.id}</p>
              </div>

              <div className="text-[11px] text-slate-500 border-t border-b border-slate-100 py-2 space-y-1 text-left">
                <p><strong>Emergency Tel:</strong> {showIdCard.guardianPhone}</p>
                <p><strong>Enrolled:</strong> {showIdCard.enrolledDate}</p>
                <p><strong>Address:</strong> {showIdCard.address || 'Colombo, Sri Lanka'}</p>
              </div>

              {/* Barcode representation */}
              <div className="pt-2">
                <div className="h-10 bg-slate-900 rounded flex items-center justify-center text-white tracking-[0.3em] font-mono font-bold text-xs">
                  ||||| ||| ||||||| |||| ||||
                </div>
                <p className="text-[10px] font-mono text-slate-400 mt-1">{showIdCard.barcode}</p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2 print:hidden">
              <button
                onClick={() => setShowIdCard(null)}
                className="px-3 py-1.5 text-xs text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 text-xs font-bold text-white bg-[#2388dc] hover:bg-[#1a74c0] rounded-lg flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Remarks Modal */}
      {showRemarksStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden max-h-[85vh] flex flex-col">
            <div className="bg-[#2388dc] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Teacher Remarks & Notes</h3>
                <p className="text-xs text-sky-100">{showRemarksStudent.firstName} {showRemarksStudent.lastName} ({showRemarksStudent.id})</p>
              </div>
              <button
                onClick={() => setShowRemarksStudent(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Existing Remarks */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800">Past Remarks by Faculty:</h4>
                {remarks.filter(r => r.studentId === showRemarksStudent.id).length === 0 ? (
                  <p className="text-slate-400 italic">No teacher remarks logged for this student yet.</p>
                ) : (
                  remarks.filter(r => r.studentId === showRemarksStudent.id).map(r => (
                    <div key={r.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{r.teacherName} ({r.subject})</span>
                        <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-semibold">{r.category}</span>
                      </div>
                      <p className="text-slate-700 italic">"{r.remark}"</p>
                      <p className="text-[10px] text-slate-400 font-mono text-right">{r.date}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add New Remark form */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-800">Add New Remark:</h4>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newRemarkCat}
                    onChange={e => setNewRemarkCat(e.target.value as any)}
                    className="p-2 border rounded-lg bg-slate-50 text-xs font-semibold"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Behavior">Behavior</option>
                    <option value="Attendance">Attendance</option>
                    <option value="Reminder">Reminder</option>
                  </select>
                </div>

                <textarea
                  value={newRemarkText}
                  onChange={e => setNewRemarkText(e.target.value)}
                  placeholder="Enter observation, guidance, or note for parent/student..."
                  rows={2}
                  className="w-full p-2.5 border rounded-lg bg-slate-50 text-xs"
                />

                <button
                  type="button"
                  onClick={() => {
                    if (!newRemarkText.trim()) return;
                    addRemark({
                      studentId: showRemarksStudent.id,
                      studentName: `${showRemarksStudent.firstName} ${showRemarksStudent.lastName}`,
                      teacherId: 'ADMIN',
                      teacherName: 'Academic Directorate',
                      subject: 'General Progress',
                      remark: newRemarkText.trim(),
                      category: newRemarkCat
                    });
                    setNewRemarkText('');
                    alert('Remark saved and posted to student & parent dashboard!');
                  }}
                  className="px-4 py-2 bg-[#2388dc] text-white font-bold rounded-lg text-xs hover:bg-[#1a74c0]"
                >
                  Save Remark
                </button>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 text-right">
              <button
                onClick={() => setShowRemarksStudent(null)}
                className="px-4 py-1.5 text-xs text-slate-600 bg-white border rounded-lg hover:bg-slate-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
