import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AdminSidebar } from '../components/AdminSidebar';
import { AdminDashboardView } from './admin/AdminDashboardView';
import { StudentRegistrationView } from './admin/StudentRegistrationView';
import { ManageStudentsView } from './admin/ManageStudentsView';
import { AttendanceView } from './admin/AttendanceView';
import { AdminScannerView } from './admin/AdminScannerView';
import { FeeManagementView } from './admin/FeeManagementView';
import { AdminSalaryView } from './admin/AdminSalaryView';
import { TeachersView } from './admin/TeachersView';
import { ClassesView } from './admin/ClassesView';
import { NotificationsView } from './admin/NotificationsView';
import { ReportsView } from './admin/ReportsView';
import { SettingsView } from './admin/SettingsView';
import { Menu, KeyRound, AlertCircle, Lock, LogOut } from 'lucide-react';

export const AdminPortalLayout: React.FC = () => {
  const {
    adminTab,
    assignments,
    studyMaterials,
    getMaterialDownloadUrl,
    messages,
    adminMustChangePassword,
    changePassword,
    logoutAdmin,
    institute
  } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSaving, setPwSaving] = useState(false);

  const handleForcedPasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');

    if (newPassword !== confirmPassword) {
      setPwError('New password and confirmation do not match.');
      return;
    }

    setPwSaving(true);
    const result = await changePassword(currentPassword, newPassword);
    setPwSaving(false);

    if (!result.ok) {
      setPwError(result.error || 'Failed to update administrator password.');
    } else {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  if (adminMustChangePassword) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#2388dc] p-6 text-white text-center">
            <div className="w-12 h-12 bg-white/15 rounded-2xl mx-auto flex items-center justify-center mb-3">
              <KeyRound className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-lg font-bold tracking-tight">Update Temporary Password</h2>
            <p className="text-xs text-sky-100 mt-1">{institute.name} Administration Security</p>
          </div>

          <form onSubmit={handleForcedPasswordUpdate} className="p-6 space-y-4 text-xs">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
              For security, please set a personal strong password (at least 8 characters including letters and numbers) before continuing.
            </div>

            {pwError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2 text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{pwError}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Current Temporary Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">New Strong Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Confirm New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={pwSaving}
                className="flex-1 py-2.5 px-4 bg-[#2388dc] hover:bg-[#1a74c0] text-white font-bold rounded-lg transition-colors"
              >
                {pwSaving ? 'Updating...' : 'Save Password & Continue'}
              </button>
              <button
                type="button"
                onClick={logoutAdmin}
                className="px-3 py-2.5 border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold rounded-lg flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (adminTab) {
      case 'dashboard':
        return <AdminDashboardView />;
      case 'student-registration':
        return <StudentRegistrationView />;
      case 'manage-students':
        return <ManageStudentsView />;
      case 'attendance':
        return <AttendanceView />;
      case 'scanner':
        return <AdminScannerView />;
      case 'fee-management':
        return <FeeManagementView />;
      case 'salaries':
        return <AdminSalaryView />;
      case 'teachers':
        return <TeachersView />;
      case 'classes':
        return <ClassesView />;
      case 'assignments':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Assignments & Homework Overview</h2>
              <p className="text-xs text-slate-500 mt-0.5">All active homework assignments posted by institute faculty</p>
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
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Teacher: <strong>{a.teacherName}</strong></span>
                    <span className="font-mono font-bold text-sky-700">{a.submissionsCount} Submissions</span>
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
              <h2 className="text-xl font-bold text-slate-900">Institute Study Resources & Notes</h2>
              <p className="text-xs text-slate-500 mt-0.5">Central repository of downloadable lecture notes, past papers, and video links</p>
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
                  <a
                    href={getMaterialDownloadUrl(m) || m.fileUrl}
                    onClick={e => {
                      const downloadUrl = getMaterialDownloadUrl(m);
                      if (!downloadUrl) {
                        e.preventDefault();
                        alert(`Downloading resource: ${m.title}`);
                      }
                    }}
                    className="block text-center py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-bold text-xs rounded-lg transition-colors"
                  >
                    Download Resource
                  </a>
                </div>
              ))}
            </div>
          </div>
        );
      case 'messages':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Institute Communications & Chat Hub</h2>
              <p className="text-xs text-slate-500 mt-0.5">Real-time messaging between students, teachers, and administration</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden divide-y divide-slate-100">
              {messages.map(msg => (
                <div key={msg.id} className="p-4 flex items-start gap-4 hover:bg-slate-50">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm shrink-0">
                    {msg.senderName.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 text-xs">
                        {msg.senderName} <span className="text-[10px] uppercase font-semibold text-sky-600 bg-sky-50 px-2 py-0.5 rounded ml-1">{msg.senderRole}</span>
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-700">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'notifications':
        return <NotificationsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <AdminDashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar matching screenshots */}
      <AdminSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Bar */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="p-1.5 text-slate-600 hover:text-slate-900 rounded-lg border border-slate-200"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-extrabold text-sm text-slate-900">Sudarshi Institute Admin</span>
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
