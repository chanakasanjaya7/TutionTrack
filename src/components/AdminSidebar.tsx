import React from 'react';
import { useApp, AdminTab } from '../context/AppContext';
import {
  Gauge,
  UserPlus,
  Users,
  ClipboardCheck,
  ScanBarcode,
  Banknote,
  DollarSign,
  GraduationCap,
  CalendarDays,
  BookOpen,
  FolderOpen,
  MessageSquare,
  Bell,
  FileSpreadsheet,
  Settings,
  X
} from 'lucide-react';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { adminTab, setAdminTab, institute } = useApp();

  const menuItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Gauge className="w-4 h-4" /> },
    { id: 'student-registration', label: 'Student Registration', icon: <UserPlus className="w-4 h-4" /> },
    { id: 'manage-students', label: 'Manage Students', icon: <Users className="w-4 h-4" /> },
    { id: 'attendance', label: 'Attendance', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'scanner', label: 'Live Attendance Kiosk', icon: <ScanBarcode className="w-4 h-4" /> },
    { id: 'fee-management', label: 'Fee Management', icon: <Banknote className="w-4 h-4" /> },
    { id: 'salaries', label: 'Teacher Payroll', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'teachers', label: 'Teachers', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'classes', label: 'Classes', icon: <CalendarDays className="w-4 h-4" /> },
    { id: 'assignments', label: 'Assignments', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'materials', label: 'Study Resources', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'messages', label: 'Chat & Messages', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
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
        {/* Institute Title Bar matching screenshot */}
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

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map(item => {
            const isActive = adminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setAdminTab(item.id);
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

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-sky-400/30 text-[11px] text-sky-200 text-center">
          TuitionTrack &copy; {new Date().getFullYear()}
        </div>
      </aside>
    </>
  );
};
