import React, { useState } from 'react';
import { useApp, TeacherTab } from '../../context/AppContext';
import {
  CalendarDays,
  ClipboardCheck,
  MessageSquare,
  Users,
  Bell,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  PlusCircle,
  Send,
  GraduationCap,
  LogOut,
  User,
  AlertCircle,
  BookOpen,
  FolderOpen,
  DollarSign
} from 'lucide-react';

export const TeacherPortalLayout: React.FC = () => {
  const {
    currentTeacher,
    classes,
    students,
    attendance,
    markAttendance,
    remarks,
    addRemark,
    deleteRemark,
    logoutTeacher,
    institute,
    assignments,
    addAssignment,
    submissions,
    gradeSubmission,
    studyMaterials,
    uploadMaterial,
    messages,
    sendMessage,
    salaries
  } = useApp();

  const [activeTab, setActiveTab] = useState<TeacherTab>('classes');
  const [selectedClassId, setSelectedClassId] = useState<string>('');

  // Remark form state
  const [remarkStudentId, setRemarkStudentId] = useState(students[0]?.id || '');
  const [remarkCategory, setRemarkCategory] = useState<'Academic' | 'Behavior' | 'Attendance' | 'Reminder'>('Academic');
  const [remarkText, setRemarkText] = useState('');
  const [remarkSuccess, setRemarkSuccess] = useState(false);

  // Assignment form state
  const [asnTitle, setAsnTitle] = useState('');
  const [asnDesc, setAsnDesc] = useState('');
  const [asnDueDate, setAsnDueDate] = useState('');
  const [asnMaxScore, setAsnMaxScore] = useState(100);

  // Material form state
  const [matTitle, setMatTitle] = useState('');
  const [matType, setMatType] = useState<'PDF' | 'Video' | 'Notes' | 'Past Paper'>('PDF');
  const [matFile, setMatFile] = useState<File | undefined>(undefined);

  // Chat message state
  const [chatText, setChatText] = useState('');

  if (!currentTeacher) return null;
  const teacher = currentTeacher;

  // Classes taught by this teacher (strict ID relationship)
  const teacherClasses = classes.filter(c => c.teacherId === teacher.id);

  const activeClass = teacherClasses.find(c => c.id === selectedClassId) || teacherClasses[0];

  const classStudents = students.filter(s => {
    if (!activeClass) return false;
    return s.grade === activeClass.grade;
  });

  const handleAddRemark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remarkText.trim()) return;

    const student = students.find(s => s.id === remarkStudentId);

    addRemark({
      studentId: remarkStudentId,
      studentName: student ? `${student.firstName} ${student.lastName}` : remarkStudentId,
      teacherId: teacher.id,
      teacherName: teacher.name,
      subject: teacher.subject,
      remark: remarkText.trim(),
      category: remarkCategory
    });

    setRemarkText('');
    setRemarkSuccess(true);
    setTimeout(() => setRemarkSuccess(false), 3000);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asnTitle.trim() || !activeClass) return;

    addAssignment({
      classId: activeClass.id,
      className: `${activeClass.subject} - ${activeClass.teacherName}`,
      teacherId: teacher.id,
      teacherName: teacher.name,
      title: asnTitle.trim(),
      description: asnDesc.trim(),
      dueDate: asnDueDate || '2025-11-15',
      maxScore: Number(asnMaxScore) || 100
    });

    setAsnTitle('');
    setAsnDesc('');
    alert('Assignment successfully posted to student portal!');
  };

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim() || !activeClass) return;

    uploadMaterial({
      classId: activeClass.id,
      className: `${activeClass.subject} - ${activeClass.teacherName}`,
      teacherName: teacher.name,
      title: matTitle.trim(),
      fileType: matType,
      fileUrl: '#',
      file: matFile
    });

    setMatTitle('');
    setMatFile(undefined);
    alert('Study material uploaded successfully!');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;

    sendMessage({
      senderId: teacher.id,
      senderName: teacher.name,
      senderRole: 'teacher',
      message: chatText.trim()
    });
    setChatText('');
  };

  const isStudentPresentToday = (studentId: string, classId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return attendance.find(
      a => a.studentId === studentId && a.classId === classId && a.date === today
    );
  };

  const teacherRemarksList = remarks.filter(r => r.teacherId === teacher.id);
  const teacherAssignments = assignments.filter(a => a.teacherId === teacher.id || teacherClasses.some(c => c.id === a.classId));
  const teacherMaterials = studyMaterials.filter(m => teacherClasses.some(c => c.id === m.classId));
  const teacherSalaryRecord = salaries.find(s => s.teacherId === teacher.id);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Teacher Header Bar */}
      <div className="bg-[#1e824c] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center font-bold text-lg border border-white/30 shrink-0">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">{teacher.name}</h1>
              <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded-full font-semibold">
                Faculty Portal
              </span>
            </div>
            <p className="text-xs text-emerald-100 font-medium">
              Lecturer in {teacher.subject} &middot; {institute.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={logoutTeacher}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 rounded-lg border border-white/20 transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit Portal
          </button>
        </div>
      </div>

      {/* Teacher Navigation Tabs */}
      <div className="bg-white border-b border-slate-200 px-6 py-2 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('classes')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'classes' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          Classes ({teacherClasses.length})
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'attendance' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          Attendance
        </button>

        <button
          onClick={() => setActiveTab('assignments')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'assignments' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Assignments
        </button>

        <button
          onClick={() => setActiveTab('materials')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'materials' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          Study Notes
        </button>

        <button
          onClick={() => setActiveTab('salary')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'salary' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          Salary & Payouts
        </button>

        <button
          onClick={() => setActiveTab('remarks')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'remarks' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Remarks ({teacherRemarksList.length})
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'messages' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat & Messages
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'students' ? 'bg-[#1e824c] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          Roster
        </button>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
        {activeTab === 'classes' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Teaching Timetable & Class Allocations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {teacherClasses.map(cls => (
                <div key={cls.id} className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800">{cls.day}</span>
                      <span className="text-xs font-mono font-semibold text-slate-500">{cls.room}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-lg">{cls.grade} &middot; {cls.subject}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{cls.stream || 'General'}</p>
                    <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">{cls.startTime} - {cls.endTime}</span>
                      <span className="font-mono font-bold text-slate-900">LKR {cls.monthlyFee.toLocaleString()}/mo</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => { setSelectedClassId(cls.id); setActiveTab('attendance'); }}
                      className="px-3 py-1.5 bg-[#1e824c] hover:bg-[#156d3e] text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <ClipboardCheck className="w-3.5 h-3.5" /> Take Attendance
                    </button>
                    <span className="text-[11px] text-slate-400 font-mono">{cls.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">Class Attendance Register</h2>
              <select
                value={activeClass?.id}
                onChange={e => setSelectedClassId(e.target.value)}
                className="text-xs font-semibold bg-white border border-slate-300 rounded-lg p-2"
              >
                {teacherClasses.map(c => (
                  <option key={c.id} value={c.id}>{c.grade} - {c.subject} ({c.day})</option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-800">Roll Call: {activeClass?.grade} {activeClass?.subject}</h3>
                <button
                  onClick={() => { classStudents.forEach(s => markAttendance(s.id, activeClass.id, 'Present')); alert('Marked all present!'); }}
                  className="px-3.5 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg"
                >
                  Mark All Present
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Student Name</th>
                      <th className="py-3 px-4">Student ID</th>
                      <th className="py-3 px-4 text-center">Status Today</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {classStudents.map(student => {
                      const record = isStudentPresentToday(student.id, activeClass.id);
                      return (
                        <tr key={student.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-slate-900">{student.firstName} {student.lastName}</td>
                          <td className="py-3 px-4 font-mono text-sky-700">{student.id}</td>
                          <td className="py-3 px-4 text-center">
                            {record?.status === 'Present' ? (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Present</span>
                            ) : record?.status === 'Absent' ? (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">Absent</span>
                            ) : <span className="text-slate-400">Not Marked</span>}
                          </td>
                          <td className="py-3 px-4 text-right space-x-1.5">
                            <button onClick={() => markAttendance(student.id, activeClass.id, 'Present')} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[11px] font-semibold">Present</button>
                            <button onClick={() => markAttendance(student.id, activeClass.id, 'Absent')} className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded text-[11px] font-semibold">Absent</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Homework & Assignment Management</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-800">Post New Assignment</h3>
              <form onSubmit={handleCreateAssignment} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Target Class:</label>
                    <select
                      value={activeClass?.id}
                      onChange={e => setSelectedClassId(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                    >
                      {teacherClasses.map(c => (
                        <option key={c.id} value={c.id}>{c.grade} - {c.subject}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Assignment Title:</label>
                    <input
                      type="text"
                      value={asnTitle}
                      onChange={e => setAsnTitle(e.target.value)}
                      placeholder="e.g. Chapter 4 Problem Set"
                      required
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Description & Instructions:</label>
                  <textarea
                    value={asnDesc}
                    onChange={e => setAsnDesc(e.target.value)}
                    rows={2}
                    placeholder="Enter instructions for students..."
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Due Date:</label>
                    <input
                      type="date"
                      value={asnDueDate}
                      onChange={e => setAsnDueDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Max Score:</label>
                    <input
                      type="number"
                      value={asnMaxScore}
                      onChange={e => setAsnMaxScore(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="px-5 py-2.5 bg-[#1e824c] hover:bg-[#156d3e] text-white font-bold rounded-lg">
                    Post Assignment
                  </button>
                </div>
              </form>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-sm text-slate-800">Posted Assignments ({teacherAssignments.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teacherAssignments.map(a => (
                  <div key={a.id} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">{a.className}</span>
                      <span className="font-mono text-slate-500">Due: {a.dueDate}</span>
                    </div>
                    <h4 className="font-extrabold text-slate-900 text-base">{a.title}</h4>
                    <p className="text-xs text-slate-600">{a.description}</p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-sky-700 font-semibold">
                      <span>Submissions: {a.submissionsCount}</span>
                      <span>Max Score: {a.maxScore}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Study Materials & Notes Upload</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 max-w-xl">
              <form onSubmit={handleUploadMaterial} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Select Class:</label>
                  <select
                    value={activeClass?.id}
                    onChange={e => setSelectedClassId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                  >
                    {teacherClasses.map(c => (
                      <option key={c.id} value={c.id}>{c.grade} - {c.subject}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Document Title:</label>
                  <input
                    type="text"
                    value={matTitle}
                    onChange={e => setMatTitle(e.target.value)}
                    placeholder="e.g. Lesson 5 Notes - Calculus.pdf"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">File Type:</label>
                  <select
                    value={matType}
                    onChange={e => setMatType(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="Notes">Summary Notes</option>
                    <option value="Past Paper">Past Paper</option>
                    <option value="Video">Video Link</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Attach File (PDF/Notes, optional):</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.txt"
                    onChange={e => setMatFile(e.target.files?.[0])}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-[#1e824c] hover:bg-[#156d3e] text-white font-bold rounded-lg">
                  Upload & Notify Students
                </button>
              </form>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-sm text-slate-800">Uploaded Study Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {teacherMaterials.map(m => (
                  <div key={m.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-800">{m.fileType}</span>
                    <h4 className="font-bold text-slate-900 text-xs">{m.title}</h4>
                    <p className="text-[11px] text-slate-500">{m.className}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'salary' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Salary & Monthly Payout Summary</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 max-w-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-base text-slate-900">{teacher.name}</h3>
                  <p className="text-xs text-slate-500">Lecturer in {teacher.subject}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {teacherSalaryRecord?.status || 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-500">Active Students</span>
                  <p className="text-lg font-bold font-mono text-slate-900">{teacherSalaryRecord?.activeStudentsCount ?? 0}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-500">Total Student Collections</span>
                  <p className="text-lg font-bold font-mono text-slate-900">LKR {(teacherSalaryRecord?.totalCollected ?? 0).toLocaleString()}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                  <span className="text-slate-500">Institute Commission (20%)</span>
                  <p className="text-lg font-bold font-mono text-sky-700">LKR {(teacherSalaryRecord?.instituteCommission ?? 0).toLocaleString()}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl space-y-1 border border-emerald-200">
                  <span className="text-emerald-800 font-semibold">Net Payout to Teacher</span>
                  <p className="text-xl font-extrabold font-mono text-emerald-900">LKR {(teacherSalaryRecord?.netPayout ?? 0).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'remarks' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Student Remarks & Progress Feedback</h2>
            {remarkSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold">
                Remark saved successfully!
              </div>
            )}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <form onSubmit={handleAddRemark} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Student:</label>
                    <select
                      value={remarkStudentId}
                      onChange={e => setRemarkStudentId(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                    >
                      {students.map(s => (
                        <option key={s.id} value={s.id}>{s.id} &middot; {s.firstName} {s.lastName}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Category:</label>
                    <select
                      value={remarkCategory}
                      onChange={e => setRemarkCategory(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-semibold"
                    >
                      <option value="Academic">Academic</option>
                      <option value="Behavior">Behavior</option>
                      <option value="Attendance">Attendance</option>
                      <option value="Reminder">Reminder</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Teacher Remark:</label>
                  <textarea
                    value={remarkText}
                    onChange={e => setRemarkText(e.target.value)}
                    rows={3}
                    placeholder="Enter academic observation or feedback..."
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="px-5 py-2.5 bg-[#1e824c] text-white font-bold rounded-lg">Submit Remark</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Institute Chat & Communications</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {messages.map(msg => (
                  <div key={msg.id} className="p-3 bg-slate-50 rounded-xl space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                      <span>{msg.senderName} ({msg.senderRole})</span>
                      <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-700">{msg.message}</p>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatText}
                  onChange={e => setChatText(e.target.value)}
                  placeholder="Type message to students / admin..."
                  className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
                <button type="submit" className="px-5 py-3 bg-[#1e824c] text-white font-bold rounded-xl text-xs">Send</button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Class Roster</h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Grade</th>
                    <th className="py-3 px-4">Parent Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {students.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-bold text-slate-900">{s.firstName} {s.lastName}</td>
                      <td className="py-3 px-4 font-mono text-sky-700">{s.id}</td>
                      <td className="py-3 px-4">{s.grade}</td>
                      <td className="py-3 px-4 font-mono">{s.guardianPhone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
