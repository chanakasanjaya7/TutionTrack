import React from 'react';
import { useApp, StudentTab } from '../context/AppContext';
import {
  Gauge,
  UserCheck,
  ClipboardCheck,
  Banknote,
  CalendarDays,
  GraduationCap,
  BookOpen,
  FolderOpen,
  Bell,
  Settings,
  MessageSquare,
  FileText,
  X
} from 'lucide-react';

interface StudentSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const StudentSidebar: React.FC<StudentSidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { studentTab, setStudentTab, institute } = useApp();

  const menuItems: { id: StudentTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Gauge className="w-4 h-4" /> },
    { id: 'profile', label: 'Student Profile', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'attendance', label: 'Attendance', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'fee-status', label: 'Fee Status', icon: <Banknote className="w-4 h-4" /> },
    { id: 'schedule', label: 'Class Schedule', icon: <CalendarDays className="w-4 h-4" /> },
    { id: 'teachers', label: 'Teachers', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'assignments', label: 'Assignments', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'materials', label: 'Study Resources', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'remarks', label: 'Teacher Remarks', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'exams', label: 'Exam Results', icon: <FileText className="w-4 h-4" /> },
    { id: 'messages', label: 'Chat & Messages', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#2388dc] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-sky-400/30">
          <h1 className="text-xl font-bold tracking-tight text-white select-none">
            {institute.name}
          </h1>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1 text-white/80 hover:text-white rounded-md hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map(item => {
            const isActive = studentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setStudentTab(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                  isActive
                    ? 'bg-white/20 text-white shadow-xs font-semibold'
                    : 'text-sky-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sky-400/30 text-[11px] text-sky-200 text-center">
          TuitionTrack &copy; {new Date().getFullYear()}
        </div>
      </aside>
    </>
  );
};
