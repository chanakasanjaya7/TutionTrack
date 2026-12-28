import React, { useEffect, useState } from 'react';
import { LoginRole, useApp } from '../context/AppContext';
import {
  GraduationCap,
  ShieldCheck,
  Lock,
  ArrowLeft,
  BookOpen,
  Users,
  Eye,
  EyeOff
} from 'lucide-react';

interface UnifiedLoginViewProps {
  initialRole?: LoginRole;
}

export const UnifiedLoginView: React.FC<UnifiedLoginViewProps> = ({ initialRole }) => {
  const {
    institute,
    setActivePortal,
    loginPreferredRole,
    loginStudent,
    loginTeacher,
    loginAdmin,
    adminSetupRequired
  } = useApp();

  const [loginRole, setLoginRole] = useState<LoginRole>(initialRole || loginPreferredRole || 'student');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setLoginRole(initialRole || loginPreferredRole || 'student');
  }, [initialRole, loginPreferredRole]);

  // Student form state
  const [studentIdInput, setStudentIdInput] = useState('');
  const [studentPass, setStudentPass] = useState('');
  const [showStudentPass, setShowStudentPass] = useState(false);
  const [studentError, setStudentError] = useState('');

  // Teacher form state
  const [teacherInput, setTeacherInput] = useState('');
  const [teacherPass, setTeacherPass] = useState('');
  const [showTeacherPass, setShowTeacherPass] = useState(false);
  const [teacherError, setTeacherError] = useState('');

  // Admin form state
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [adminError, setAdminError] = useState('');

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentError('');
    setIsSubmitting(true);
    const result = await loginStudent(studentIdInput, studentPass);
    setIsSubmitting(false);
    if (!result.ok) {
      setStudentError(result.error || 'Invalid Student ID/Phone or Password.');
    }
  };

  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeacherError('');
    setIsSubmitting(true);
    const result = await loginTeacher(teacherInput, teacherPass);
    setIsSubmitting(false);
    if (!result.ok) {
      setTeacherError(result.error || 'Invalid Teacher ID, Email, Phone, or Password.');
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    setIsSubmitting(true);
    const result = await loginAdmin(adminUser, adminPass);
    setIsSubmitting(false);
    if (!result.ok) {
      setAdminError(result.error || 'Invalid administrator credentials.');
    }
  };

  return (
    <div className="min-h-[85vh] bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <button
            onClick={() => setActivePortal('public')}
            className="flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>
          <span className="text-xs font-mono font-semibold text-slate-400">{institute.name}</span>
        </div>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-sky-100 text-sky-700 rounded-2xl mx-auto flex items-center justify-center font-bold shadow-inner">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Portal Login</h1>
          <p className="text-xs text-slate-500">Select your user role and enter your ID/Username and Password to access your dashboard</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setLoginRole('student')}
            className={`py-2 rounded-xl transition-all flex flex-col items-center gap-1 ${
              loginRole === 'student'
                ? 'bg-[#2388dc] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            Student / Parent
          </button>

          <button
            type="button"
            onClick={() => setLoginRole('teacher')}
            className={`py-2 rounded-xl transition-all flex flex-col items-center gap-1 ${
              loginRole === 'teacher'
                ? 'bg-[#1e824c] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Teacher
          </button>

          <button
            type="button"
            onClick={() => setLoginRole('admin')}
            className={`py-2 rounded-xl transition-all flex flex-col items-center gap-1 ${
              loginRole === 'admin'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin
          </button>
        </div>

        {/* Login Forms based on Role */}
        {loginRole === 'student' && (
          <form onSubmit={handleStudentSubmit} className="space-y-4 animate-fade-in text-xs">
            {studentError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 font-semibold">
                {studentError}
              </div>
            )}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Student ID or Phone Number:</label>
              <input
                type="text"
                value={studentIdInput}
                onChange={e => setStudentIdInput(e.target.value)}
                placeholder="Enter Student ID or registered phone"
                autoComplete="username"
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Password:</label>
              <div className="relative">
                <input
                  type={showStudentPass ? 'text' : 'password'}
                  value={studentPass}
                  onChange={e => setStudentPass(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  className="w-full px-4 py-3 pr-10 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowStudentPass(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle student password visibility"
                >
                  {showStudentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-[#2388dc] hover:bg-[#1a74c0] disabled:opacity-60 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Sign In to Student Portal
            </button>
          </form>
        )}

        {loginRole === 'teacher' && (
          <form onSubmit={handleTeacherSubmit} className="space-y-4 animate-fade-in text-xs">
            {teacherError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 font-semibold">
                {teacherError}
              </div>
            )}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Teacher ID, Email or Phone:</label>
              <input
                type="text"
                value={teacherInput}
                onChange={e => setTeacherInput(e.target.value)}
                placeholder="Enter Teacher ID, email, or phone"
                autoComplete="username"
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Teacher Password:</label>
              <div className="relative">
                <input
                  type={showTeacherPass ? 'text' : 'password'}
                  value={teacherPass}
                  onChange={e => setTeacherPass(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  className="w-full px-4 py-3 pr-10 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowTeacherPass(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle teacher password visibility"
                >
                  {showTeacherPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-[#1e824c] hover:bg-[#156d3e] disabled:opacity-60 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" /> Sign In to Teacher Portal
            </button>
          </form>
        )}

        {loginRole === 'admin' && (
          adminSetupRequired ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-2">
                <p className="font-bold">Initial Administrator Setup Required</p>
                <p>No administrator account has been configured in the database yet. Open the setup gateway to create the first administrator account.</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePortal('admin-login')}
                className="w-full py-3 bg-[#2388dc] hover:bg-[#1a74c0] text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> Open Initial Admin Setup
              </button>
            </div>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-4 animate-fade-in text-xs">
              {adminError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 font-semibold">
                  {adminError}
                </div>
              )}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Admin Username:</label>
              <input
                type="text"
                value={adminUser}
                onChange={e => setAdminUser(e.target.value)}
                placeholder="Username"
                autoComplete="username"
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Admin Password:</label>
              <div className="relative">
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  value={adminPass}
                  onChange={e => setAdminPass(e.target.value)}
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                  className="w-full px-4 py-3 pr-10 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle admin password visibility"
                >
                  {showAdminPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Sign In to Admin Portal
            </button>
          </form>
          )
        )}

        <div className="pt-2 text-center text-[11px] text-slate-400">
          Secure Authentication Gateway &middot; {institute.name}
        </div>
      </div>
    </div>
  );
};
