/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { PublicWebsite } from './views/PublicWebsite';
import { AdminLogin } from './views/AdminLogin';
import { AdminPortalLayout } from './views/AdminPortalLayout';
import { StudentPortalLayout } from './views/StudentPortalLayout';
import { TeacherPortalLayout } from './views/teacher/TeacherPortalLayout';
import { UnifiedLoginView } from './views/UnifiedLoginView';
import { FeeReceiptModal } from './components/FeeReceiptModal';

const AppContent: React.FC = () => {
  const {
    activePortal,
    isAdminAuthenticated,
    isTeacherAuthenticated,
    isStudentAuthenticated,
    currentTeacher,
    currentStudent
  } = useApp();

  const renderCurrentPortal = () => {
    switch (activePortal) {
      case 'public':
        return <PublicWebsite />;
      case 'login':
        return <UnifiedLoginView />;
      case 'admin-login':
        return <AdminLogin />;
      case 'admin':
        if (!isAdminAuthenticated) {
          return <AdminLogin />;
        }
        return <AdminPortalLayout />;
      case 'teacher':
        if (!isTeacherAuthenticated || !currentTeacher) {
          return <UnifiedLoginView initialRole="teacher" />;
        }
        return <TeacherPortalLayout />;
      case 'student':
        if (!isStudentAuthenticated || !currentStudent) {
          return <UnifiedLoginView initialRole="student" />;
        }
        return <StudentPortalLayout />;
      default:
        return <PublicWebsite />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-1">
        {renderCurrentPortal()}
      </div>
      <FeeReceiptModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};
