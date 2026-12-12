import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StudentSidebar } from '../components/StudentSidebar';
import { StudentDashboardView } from './student/StudentDashboardView';
import { StudentProfileView } from './student/StudentProfileView';
import { StudentAttendanceView } from './student/StudentAttendanceView';
import { StudentFeeView } from './student/StudentFeeView';
import { StudentScheduleView } from './student/StudentScheduleView';
import { StudentRemarksView } from './student/StudentRemarksView';
import { StudentExamsView } from './student/StudentExamsView';
import { TeachersView } from './admin/TeachersView';
import { NotificationsView } from './admin/NotificationsView';
import { Menu, Send } from 'lucide-react';

export const StudentPortalLayout: React.FC = () => {
  const { studentTab, assignments, submitAssignment, studyMaterials, getMaterialDownloadUrl, messages, sendMessage, currentStudent } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [answerText, setAnswerText] = useState('');
  const [chatText, setChatText] = useState('');

  if (!currentStudent) return null;
  const student = currentStudent;

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;

    sendMessage({
      senderId: student.id,
      senderName: `${student.firstName} ${student.lastName}`,
      senderRole: 'student',
      message: chatText.trim()
    });
    setChatText('');
  };

  const renderContent = () => {
    switch (studentTab) {
      case 'dashboard':
        return <StudentDashboardView />;
      case 'profile':
        return <StudentProfileView />;
      case 'attendance':
        return <StudentAttendanceView />;
      case 'fee-status':
        return <StudentFeeView />;
      case 'schedule':
        return <StudentScheduleView />;
      case 'teachers':
        return <TeachersView />;
      case 'assignments':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Assignments & Homework Portal</h2>
              <p className="text-xs text-slate-500 mt-0.5">View assigned homework and upload your solutions for teacher grading</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {assignments.map(a => (
                <div key={a.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800">{a.className}</span>
                    <span className="text-xs font-mono text-slate-500">Due: {a.dueDate}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{a.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{a.description}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Teacher: <strong>{a.teacherName}</strong></span>
                    <button
                      onClick={() => {
                        const ans = prompt(`Submit answer for "${a.title}":`, 'Completed all problems attached.');
                        if (ans) {
                          submitAssignment({
                            assignmentId: a.id,
                            studentId: student.id,
                            studentName: `${student.firstName} ${student.lastName}`,
                            answerText: ans,
                            score: 92,
                            feedback: 'Pending teacher evaluation'
                          });
                          alert('Assignment submitted successfully!');
                        }
                      }}
                      className="px-3 py-1.5 bg-[#1e824c] hover:bg-[#156d3e] text-white font-bold rounded-lg shadow-2xs"
                    >
                      Submit Assignment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'materials':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Study Resources & Lecture Notes</h2>
              <p className="text-xs text-slate-500 mt-0.5">Download teacher-uploaded PDF notes, past papers, and reference guides</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {studyMaterials.map(m => (
                <div key={m.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-800">{m.fileType}</span>
                    <span className="text-xs font-mono text-slate-400">{m.uploadDate}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{m.title}</h3>
                  <p className="text-xs text-slate-500">{m.className} &middot; {m.teacherName}</p>
                  <button
                    onClick={() => {
                      const downloadUrl = getMaterialDownloadUrl(m);
                      if (downloadUrl) {
                        window.location.assign(downloadUrl);
                      } else {
                        alert(`Downloading resource: ${m.title}`);
                      }
                    }}
                    className="w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-bold text-xs rounded-lg transition-colors"
                  >
                    Download Note
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'remarks':
        return <StudentRemarksView />;
      case 'exams':
        return <StudentExamsView />;
      case 'messages':
        return (
          <div className="space-y-6 max-w-3xl mx-auto">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Student & Teacher Chat Hub</h2>
              <p className="text-xs text-slate-500 mt-0.5">Ask questions directly to your teachers and institute admin</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {messages.map(msg => (
                  <div key={msg.id} className={`p-3.5 rounded-2xl space-y-1 ${msg.senderId === student.id ? 'bg-emerald-50 ml-8 border border-emerald-200' : 'bg-slate-50 mr-8 border border-slate-200'}`}>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                      <span>{msg.senderName} ({msg.senderRole})</span>
                      <span className="text-[10px] text-slate-400 font-mono">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{msg.message}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2 pt-2 border-t border-slate-100">
                <input
                  type="text"
                  value={chatText}
                  onChange={e => setChatText(e.target.value)}
                  placeholder="Ask a question about homework, classes, or exams..."
                  className="flex-1 p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#1e824c] hover:bg-[#156d3e] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-4 h-4" /> Send
                </button>
              </form>
            </div>
          </div>
        );
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <StudentProfileView />;
      default:
        return <StudentDashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Student Sidebar matching screenshot image_ec7bf1ac.png */}
      <StudentSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-extrabold text-sm text-slate-900">Student Portal</span>
          <div className="w-6" />
        </div>

        {/* Viewport */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
