import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Student,
  Teacher,
  TuitionClass,
  AttendanceRecord,
  FeePayment,
  SystemNotification,
  InstituteInfo,
  TeacherRemark,
  ExamMark,
  EnrollmentRequest,
  Assignment,
  AssignmentSubmission,
  StudyMaterial,
  ChatMessage,
  TeacherSalary
} from '../types';
import {
  INITIAL_INSTITUTE,
  INITIAL_TEACHERS,
  INITIAL_CLASSES,
  INITIAL_NOTIFICATIONS
} from '../data/initialData';
import { apiRequest, getApiUrl } from '../api/client';

export type ActivePortal = 'public' | 'admin' | 'admin-login' | 'teacher' | 'student' | 'login';
export type LoginRole = 'student' | 'teacher' | 'admin';

export interface LoginResult {
  ok: boolean;
  error?: string;
}

export type AdminTab =
  | 'dashboard'
  | 'student-registration'
  | 'manage-students'
  | 'attendance'
  | 'scanner'
  | 'fee-management'
  | 'salaries'
  | 'teachers'
  | 'classes'
  | 'assignments'
  | 'materials'
  | 'messages'
  | 'notifications'
  | 'reports'
  | 'settings';

export type StudentTab =
  | 'dashboard'
  | 'profile'
  | 'attendance'
  | 'fee-status'
  | 'schedule'
  | 'teachers'
  | 'assignments'
  | 'materials'
  | 'messages'
  | 'remarks'
  | 'exams'
  | 'notifications'
  | 'settings';

export type TeacherTab =
  | 'classes'
  | 'attendance'
  | 'assignments'
  | 'materials'
  | 'salary'
  | 'messages'
  | 'remarks'
  | 'exams'
  | 'students'
  | 'notifications';

interface AppContextType {
  isApiConnected: boolean;
  activePortal: ActivePortal;
  setActivePortal: (portal: ActivePortal) => void;
  loginPreferredRole: LoginRole;
  openLogin: (role?: LoginRole) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  studentTab: StudentTab;
  setStudentTab: (tab: StudentTab) => void;
  teacherTab: TeacherTab;
  setTeacherTab: (tab: TeacherTab) => void;

  isAdminAuthenticated: boolean;
  isTeacherAuthenticated: boolean;
  isStudentAuthenticated: boolean;
  adminSetupRequired: boolean;
  adminMustChangePassword: boolean;
  setupInitialAdmin: (data: { username: string; fullName: string; email?: string; password: string }) => Promise<LoginResult>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<LoginResult>;
  loginAdmin: (user: string, pass: string) => Promise<LoginResult>;
  logoutAdmin: () => void;

  currentTeacher: Teacher | null;
  loginTeacher: (identifier: string, password: string) => Promise<LoginResult>;
  logoutTeacher: () => void;

  currentStudent: Student | null;
  loginStudent: (studentId: string, password: string) => Promise<LoginResult>;
  logoutStudent: () => void;

  institute: InstituteInfo;
  updateInstitute: (info: Partial<InstituteInfo>) => void;

  students: Student[];
  teachers: Teacher[];
  classes: TuitionClass[];
  attendance: AttendanceRecord[];
  fees: FeePayment[];
  notifications: SystemNotification[];
  remarks: TeacherRemark[];
  examMarks: ExamMark[];
  enrollments: EnrollmentRequest[];
  assignments: Assignment[];
  submissions: AssignmentSubmission[];
  studyMaterials: StudyMaterial[];
  messages: ChatMessage[];
  salaries: TeacherSalary[];

  addStudent: (
  student: Omit<Student, 'id' | 'enrolledDate' | 'barcode' | 'status'> & { photoFile?: File }
) => Promise<{
  student: Student;
  temporaryPassword?: string;
}>;

  updateStudent: (student: Student & { photoFile?: File }) => void;
  deleteStudent: (id: string) => void;

  markAttendance: (studentId: string, classId: string, status?: 'Present' | 'Absent' | 'Late') => void;
  batchMarkAttendance: (records: { studentId: string; classId: string; status: 'Present' | 'Absent' | 'Late' }[]) => void;

  recordFee: (fee: Omit<FeePayment, 'id' | 'date'>) => Promise<FeePayment>;
  addClass: (cls: Omit<TuitionClass, 'id'>) => TuitionClass;
  updateClass: (cls: TuitionClass) => void;
  deleteClass: (id: string) => void;

  addTeacher: (teacher: Omit<Teacher, 'id'>) => Teacher;
  deleteTeacher: (id: string) => void;

  addRemark: (remark: Omit<TeacherRemark, 'id' | 'date'>) => TeacherRemark;
  deleteRemark: (id: string) => void;

  addExamMark: (exam: Omit<ExamMark, 'id' | 'date'>) => ExamMark;
  deleteExamMark: (id: string) => void;

  addAssignment: (data: Omit<Assignment, 'id' | 'submissionsCount'>) => Assignment;
  submitAssignment: (data: Omit<AssignmentSubmission, 'id' | 'submittedDate' | 'status'> & { file?: File }) => void;
  gradeSubmission: (subId: string, score: number, feedback: string) => void;
  uploadMaterial: (data: Omit<StudyMaterial, 'id' | 'uploadDate'> & { file?: File }) => void;
  getMaterialDownloadUrl: (material: StudyMaterial) => string;
  sendMessage: (data: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  updateSalaryStatus: (id: string, status: 'Paid' | 'Pending') => void;

  submitEnrollmentRequest: (req: Omit<EnrollmentRequest, 'id' | 'date' | 'status'>) => EnrollmentRequest;
  approveEnrollmentRequest: (id: string) => void;
  rejectEnrollmentRequest: (id: string) => void;

  addNotification: (notif: Omit<SystemNotification, 'id' | 'date'>) => void;
  markNotificationRead: (id: string) => void;

  selectedReceipt: FeePayment | null;
  setSelectedReceipt: (fee: FeePayment | null) => void;

  stats: {
    totalStudents: number;
    todayAttendance: number;
    pendingFees: number;
    activeClasses: number;
  };

  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const PUBLIC_INITIAL_TEACHERS: Teacher[] = INITIAL_TEACHERS.map(t => ({
  ...t,
  phone: '',
  email: ''
}));

const PUBLIC_INITIAL_NOTIFICATIONS: SystemNotification[] = INITIAL_NOTIFICATIONS.filter(
  n => n.target === 'all'
);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isApiConnected, setIsApiConnected] = useState<boolean>(false);
  const [activePortal, setActivePortal] = useState<ActivePortal>('public');
  const [loginPreferredRole, setLoginPreferredRole] = useState<LoginRole>('student');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [studentTab, setStudentTab] = useState<StudentTab>('dashboard');
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('classes');

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState<boolean>(false);
  const [isStudentAuthenticated, setIsStudentAuthenticated] = useState<boolean>(false);
  const [adminSetupRequired, setAdminSetupRequired] = useState<boolean>(false);
  const [adminMustChangePassword, setAdminMustChangePassword] = useState<boolean>(false);
  const [backendStats, setBackendStats] = useState<{
    totalStudents: number;
    todayAttendance: number;
    pendingFees: number;
    activeClasses: number;
  } | null>(null);

  const [institute, setInstitute] = useState<InstituteInfo>(INITIAL_INSTITUTE);
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>(PUBLIC_INITIAL_TEACHERS);
  const [classes, setClasses] = useState<TuitionClass[]>(INITIAL_CLASSES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [fees, setFees] = useState<FeePayment[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>(PUBLIC_INITIAL_NOTIFICATIONS);
  const [remarks, setRemarks] = useState<TeacherRemark[]>([]);
  const [examMarks, setExamMarks] = useState<ExamMark[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRequest[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([]);
  const [studyMaterials, setStudyMaterials] = useState<StudyMaterial[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [salaries, setSalaries] = useState<TeacherSalary[]>([]);

  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [currentTeacher, setCurrentTeacher] = useState<Teacher | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<FeePayment | null>(null);

  const clearPrivateState = useCallback(() => {
    setIsAdminAuthenticated(false);
    setIsTeacherAuthenticated(false);
    setIsStudentAuthenticated(false);
    setAdminMustChangePassword(false);
    setBackendStats(null);
    setCurrentStudent(null);
    setCurrentTeacher(null);
    setStudents([]);
    setAttendance([]);
    setFees([]);
    setRemarks([]);
    setExamMarks([]);
    setEnrollments([]);
    setAssignments([]);
    setSubmissions([]);
    setStudyMaterials([]);
    setMessages([]);
    setSalaries([]);
    setSelectedReceipt(null);
  }, []);

  const openLogin = useCallback((role: LoginRole = 'student') => {
    setLoginPreferredRole(role);
    setActivePortal('login');
  }, []);

  const hydrateFromBackend = useCallback(async (restorePortal = false) => {
    const data = await apiRequest('/api/bootstrap');
    if (data.backend !== 'codeigniter4') return false;

    setIsApiConnected(true);
    setAdminSetupRequired(Boolean(data.adminSetupRequired));
    setAdminMustChangePassword(Boolean(data.mustChangePassword));
    if (data.institute) setInstitute(data.institute);
    if (Array.isArray(data.teachers)) setTeachers(data.teachers);
    if (Array.isArray(data.classes)) setClasses(data.classes);
    if (Array.isArray(data.notifications)) setNotifications(data.notifications);

    if (data.authenticated) {
      if (data.stats && typeof data.stats === 'object') {
        setBackendStats({
          totalStudents: Number(data.stats.totalStudents ?? 0),
          todayAttendance: Number(data.stats.todayAttendance ?? 0),
          pendingFees: Number(data.stats.pendingFees ?? 0),
          activeClasses: Number(data.stats.activeClasses ?? 0),
        });
      }
      if (Array.isArray(data.students)) setStudents(data.students);
      if (Array.isArray(data.attendance)) setAttendance(data.attendance);
      if (Array.isArray(data.fees)) setFees(data.fees);
      if (Array.isArray(data.remarks)) setRemarks(data.remarks);
      if (Array.isArray(data.examMarks)) setExamMarks(data.examMarks);
      if (Array.isArray(data.enrollments)) setEnrollments(data.enrollments);
      if (Array.isArray(data.assignments)) setAssignments(data.assignments);
      if (Array.isArray(data.submissions)) setSubmissions(data.submissions);
      if (Array.isArray(data.studyMaterials)) setStudyMaterials(data.studyMaterials);
      if (Array.isArray(data.messages)) setMessages(data.messages);
      if (Array.isArray(data.salaries)) setSalaries(data.salaries);

      if (data.role === 'admin') {
        setIsAdminAuthenticated(true);
        setIsTeacherAuthenticated(false);
        setIsStudentAuthenticated(false);
        setCurrentTeacher(null);
        setCurrentStudent(null);
        if (restorePortal) setActivePortal('admin');
      } else if (data.role === 'teacher' && data.currentTeacher) {
        setIsAdminAuthenticated(false);
        setIsTeacherAuthenticated(true);
        setIsStudentAuthenticated(false);
        setCurrentTeacher(data.currentTeacher);
        setCurrentStudent(null);
        if (restorePortal) setActivePortal('teacher');
      } else if (data.role === 'student' && data.currentStudent) {
        setIsAdminAuthenticated(false);
        setIsTeacherAuthenticated(false);
        setIsStudentAuthenticated(true);
        setCurrentStudent(data.currentStudent);
        setCurrentTeacher(null);
        if (restorePortal) setActivePortal('student');
      } else {
        clearPrivateState();
      }
    } else {
      clearPrivateState();
    }

    return true;
  }, [clearPrivateState]);

  useEffect(() => {
    hydrateFromBackend(true).catch(() => {
      // Running in standalone Vite/Node preview without PHP backend.
      setIsApiConnected(false);
    });
  }, [hydrateFromBackend]);

  const setupInitialAdmin = async (payload: {
    username: string;
    fullName: string;
    email?: string;
    password: string;
  }): Promise<LoginResult> => {
    if (!isApiConnected) {
      return {
        ok: false,
        error: 'Authentication backend is unavailable. Run the application via CodeIgniter 4 / Apache.'
      };
    }

    try {
      await apiRequest('/api/auth/setup-admin', {
        method: 'POST',
        body: payload
      });
      setAdminSetupRequired(false);
      setAdminMustChangePassword(false);
      await hydrateFromBackend(false);
      setIsAdminAuthenticated(true);
      setActivePortal('admin');
      setAdminTab('dashboard');
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Failed to configure administrator account.' };
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<LoginResult> => {
    if (!isApiConnected) {
      return {
        ok: false,
        error: 'Authentication backend is unavailable. Run the application via CodeIgniter 4 / Apache.'
      };
    }

    try {
      await apiRequest('/api/auth/change-password', {
        method: 'POST',
        body: { currentPassword, newPassword }
      });
      setAdminMustChangePassword(false);
      await hydrateFromBackend(false);
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Failed to update password.' };
    }
  };

  const loginAdmin = async (user: string, pass: string): Promise<LoginResult> => {
    if (!user.trim() || !pass) {
      return { ok: false, error: 'Username and password are required.' };
    }
    if (!isApiConnected) {
      return {
        ok: false,
        error: 'Authentication backend is unavailable. Run the application via CodeIgniter 4 / Apache.'
      };
    }

    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { role: 'admin', identifier: user.trim(), password: pass }
      });
      setAdminMustChangePassword(Boolean(res.mustChangePassword));
      await hydrateFromBackend(false);
      setIsAdminAuthenticated(true);
      setActivePortal('admin');
      setAdminTab('dashboard');
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Invalid administrator credentials.' };
    }
  };

  const logoutAdmin = () => {
    if (isApiConnected) {
      apiRequest('/api/auth/logout', { method: 'POST' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
    clearPrivateState();
    setActivePortal('public');
  };

  const loginStudent = async (studentId: string, password: string): Promise<LoginResult> => {
    if (!studentId.trim() || !password) {
      return { ok: false, error: 'Student ID/Phone and password are required.' };
    }
    if (!isApiConnected) {
      return {
        ok: false,
        error: 'Authentication backend is unavailable. Run the application via CodeIgniter 4 / Apache.'
      };
    }

    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { role: 'student', identifier: studentId.trim(), password }
      });
      if (res.user) {
        setCurrentStudent(res.user);
        setIsStudentAuthenticated(true);
      }
      await hydrateFromBackend(false);
      setActivePortal('student');
      setStudentTab('dashboard');
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Invalid Student ID or password.' };
    }
  };

  const logoutStudent = () => {
    if (isApiConnected) {
      apiRequest('/api/auth/logout', { method: 'POST' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
    clearPrivateState();
    setActivePortal('public');
  };

  const loginTeacher = async (identifier: string, password: string): Promise<LoginResult> => {
    if (!identifier.trim() || !password) {
      return { ok: false, error: 'Teacher ID/Email/Phone and password are required.' };
    }
    if (!isApiConnected) {
      return {
        ok: false,
        error: 'Authentication backend is unavailable. Run the application via CodeIgniter 4 / Apache.'
      };
    }

    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: { role: 'teacher', identifier: identifier.trim(), password }
      });
      if (res.user) {
        setCurrentTeacher(res.user);
        setIsTeacherAuthenticated(true);
      }
      await hydrateFromBackend(false);
      setActivePortal('teacher');
      setTeacherTab('classes');
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Invalid Teacher ID or password.' };
    }
  };

  const logoutTeacher = () => {
    if (isApiConnected) {
      apiRequest('/api/auth/logout', { method: 'POST' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
    clearPrivateState();
    setActivePortal('public');
  };

  const updateInstitute = (info: Partial<InstituteInfo>) => {
    setInstitute((prev: InstituteInfo) => ({ ...prev, ...info }));
    if (isApiConnected) {
      apiRequest('/api/settings/institute', { method: 'POST', body: info })
        .then(res => {
          if (res.institute) setInstitute(res.institute);
        })
        .catch(() => undefined);
    }
  };

  const addStudent = async (
  data: Omit<Student, 'id' | 'enrolledDate' | 'barcode' | 'status'> & { photoFile?: File }
): Promise<{ student: Student; temporaryPassword?: string }> => { 

    if (!isApiConnected) {
      throw new Error('Backend server is not connected.');
    }

    let res;
    if (data.photoFile) {
      const fd = new FormData();
      fd.append('firstName', data.firstName);
      fd.append('lastName', data.lastName);
      fd.append('dob', data.dob);
      fd.append('gender', data.gender);
      fd.append('address', data.address);
      fd.append('studentPhone', data.studentPhone);
      fd.append('guardianName', data.guardianName);
      fd.append('guardianPhone', data.guardianPhone);
      fd.append('email', data.email);
      fd.append('grade', data.grade);
      if (data.stream) fd.append('stream', data.stream);
      fd.append('subjects', JSON.stringify(data.subjects));
      fd.append('monthlyFee', String(data.monthlyFee));
      fd.append('photo', data.photoFile);
      res = await apiRequest('/api/students', { method: 'POST', body: fd, isFormData: true });
    } else {
      const { photoFile: _ignored, ...jsonPayload } = data;
      res = await apiRequest('/api/students', { method: 'POST', body: jsonPayload });
    }

    const created: Student = res.student;
setStudents(prev => [created, ...prev]);
hydrateFromBackend(false).catch(() => undefined);

return {
  student: created,
  temporaryPassword: res.temporaryPassword
};
  };

  const updateStudent = (updated: Student & { photoFile?: File }) => {
    const { photoFile, ...clean } = updated;
    setStudents(prev => prev.map(s => (s.id === clean.id ? clean : s)));
    if (currentStudent && currentStudent.id === clean.id) {
      setCurrentStudent(clean);
    }

    if (isApiConnected) {
      const sendUpdate = async () => {
        let res;
        if (photoFile) {
          const fd = new FormData();
          fd.append('firstName', clean.firstName);
          fd.append('lastName', clean.lastName);
          fd.append('dob', clean.dob);
          fd.append('gender', clean.gender);
          fd.append('address', clean.address);
          fd.append('studentPhone', clean.studentPhone);
          fd.append('guardianName', clean.guardianName);
          fd.append('guardianPhone', clean.guardianPhone);
          fd.append('email', clean.email);
          fd.append('grade', clean.grade);
          if (clean.stream) fd.append('stream', clean.stream);
          fd.append('subjects', JSON.stringify(clean.subjects));
          fd.append('monthlyFee', String(clean.monthlyFee));
          fd.append('status', clean.status);
          fd.append('photo', photoFile);
          res = await apiRequest(`/api/students/${clean.id}`, { method: 'POST', body: fd, isFormData: true });
        } else {
          res = await apiRequest(`/api/students/${clean.id}`, { method: 'PUT', body: clean });
        }
        if (res.student) {
          setStudents(prev => prev.map(s => (s.id === res.student.id ? res.student : s)));
          if (currentStudent && currentStudent.id === res.student.id) {
            setCurrentStudent(res.student);
          }
        }
      };
      sendUpdate().catch(() => undefined);
    }
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    if (isApiConnected) {
      apiRequest(`/api/students/${id}`, { method: 'DELETE' }).catch(() => undefined);
    }
  };

  const markAttendance = (studentId: string, classId: string, status: 'Present' | 'Absent' | 'Late' = 'Present') => {
    const student = students.find(s => s.id === studentId);
    const cls = classes.find(c => c.id === classId);
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newRecord: AttendanceRecord = {
      id: `ATT${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      studentId,
      studentName: student ? `${student.firstName} ${student.lastName}` : studentId,
      grade: student ? student.grade : 'Grade 10',
      classId,
      className: cls ? `${cls.subject} - ${cls.teacherName}` : 'Tuition Class',
      date: today,
      time: nowTime,
      status
    };

    setAttendance(prev => [newRecord, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/attendance/mark', {
        method: 'POST',
        body: { studentId, classId, status }
      })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const batchMarkAttendance = (records: { studentId: string; classId: string; status: 'Present' | 'Absent' | 'Late' }[]) => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const created: AttendanceRecord[] = records.map((r, i) => {
      const student = students.find(s => s.id === r.studentId);
      const cls = classes.find(c => c.id === r.classId);
      return {
        id: `ATT${Date.now()}-${i}`,
        studentId: r.studentId,
        studentName: student ? `${student.firstName} ${student.lastName}` : r.studentId,
        grade: student ? student.grade : 'Grade 10',
        classId: r.classId,
        className: cls ? `${cls.subject} - ${cls.teacherName}` : 'Tuition Class',
        date: today,
        time: nowTime,
        status: r.status
      };
    });

    setAttendance(prev => [...created, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/attendance/batch', { method: 'POST', body: { records } })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const recordFee = async (feeData: Omit<FeePayment, 'id' | 'date'>): Promise<FeePayment> => {
    if (!isApiConnected) {
      throw new Error('Backend server is not connected.');
    }

    const res = await apiRequest('/api/fees', { method: 'POST', body: feeData });
    const created: FeePayment = res.fee;
    setFees(prev => [created, ...prev]);
    hydrateFromBackend(false).catch(() => undefined);
    return created;
  };

  const addClass = (data: Omit<TuitionClass, 'id'>): TuitionClass => {
    const newId = `CLS${String(classes.length + 1).padStart(3, '0')}`;
    const newClass: TuitionClass = { ...data, id: newId };
    setClasses(prev => [...prev, newClass]);

    if (isApiConnected) {
      apiRequest('/api/classes', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
    return newClass;
  };

  const updateClass = (updated: TuitionClass) => {
    setClasses(prev => prev.map(c => (c.id === updated.id ? updated : c)));
    if (isApiConnected) {
      apiRequest(`/api/classes/${updated.id}`, { method: 'PUT', body: updated }).catch(() => undefined);
    }
  };

  const deleteClass = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));

    if (isApiConnected) {
      apiRequest(`/api/classes/${id}`, { method: 'DELETE' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const addTeacher = (data: Omit<Teacher, 'id'>): Teacher => {
    const newId = `TCH${String(teachers.length + 1).padStart(3, '0')}`;
    const newTeacher: Teacher = { ...data, id: newId };
    setTeachers(prev => [...prev, newTeacher]);

    if (isApiConnected) {
      apiRequest('/api/teachers', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
    return newTeacher;
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
    if (isApiConnected) {
      apiRequest(`/api/teachers/${id}`, { method: 'DELETE' }).catch(() => undefined);
    }
  };

  const addRemark = (data: Omit<TeacherRemark, 'id' | 'date'>): TeacherRemark => {
    const newRemark: TeacherRemark = {
      ...data,
      id: `REM${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setRemarks(prev => [newRemark, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/remarks', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }

    return newRemark;
  };

  const deleteRemark = (id: string) => {
    setRemarks(prev => prev.filter(r => r.id !== id));
    if (isApiConnected) {
      apiRequest(`/api/remarks/${id}`, { method: 'DELETE' }).catch(() => undefined);
    }
  };

  const addExamMark = (data: Omit<ExamMark, 'id' | 'date'>): ExamMark => {
    const newExam: ExamMark = {
      ...data,
      id: `EXM${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setExamMarks(prev => [newExam, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/exams', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }

    return newExam;
  };

  const deleteExamMark = (id: string) => {
    setExamMarks(prev => prev.filter(e => e.id !== id));
    if (isApiConnected) {
      apiRequest(`/api/exams/${id}`, { method: 'DELETE' }).catch(() => undefined);
    }
  };

  const addAssignment = (data: Omit<Assignment, 'id' | 'submissionsCount'>): Assignment => {
    const newAssignment: Assignment = {
      ...data,
      id: `ASN${Date.now()}`,
      submissionsCount: 0
    };
    setAssignments(prev => [newAssignment, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/assignments', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }

    return newAssignment;
  };

  const submitAssignment = (data: Omit<AssignmentSubmission, 'id' | 'submittedDate' | 'status'> & { file?: File }) => {
    const { file, ...clean } = data;
    const newSub: AssignmentSubmission = {
      ...clean,
      id: `SUB${Date.now()}`,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'Submitted'
    };
    setSubmissions(prev => [newSub, ...prev]);
    setAssignments(prev => prev.map(a => a.id === clean.assignmentId ? { ...a, submissionsCount: a.submissionsCount + 1 } : a));

    if (isApiConnected) {
      if (file) {
        const fd = new FormData();
        fd.append('assignmentId', clean.assignmentId);
        fd.append('studentId', clean.studentId);
        fd.append('studentName', clean.studentName);
        if (clean.answerText) fd.append('answerText', clean.answerText);
        fd.append('file', file);
        apiRequest('/api/submissions', { method: 'POST', body: fd, isFormData: true })
          .then(() => hydrateFromBackend(false))
          .catch(() => undefined);
      } else {
        apiRequest('/api/submissions', { method: 'POST', body: clean })
          .then(() => hydrateFromBackend(false))
          .catch(() => undefined);
      }
    }
  };

  const gradeSubmission = (subId: string, score: number, feedback: string) => {
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, score, feedback, status: 'Graded' } : s));
    if (isApiConnected) {
      apiRequest(`/api/submissions/${subId}/grade`, { method: 'POST', body: { score, feedback } }).catch(() => undefined);
    }
  };

  const uploadMaterial = (data: Omit<StudyMaterial, 'id' | 'uploadDate'> & { file?: File }) => {
    const { file, ...clean } = data;
    const newMat: StudyMaterial = {
      ...clean,
      id: `MAT${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setStudyMaterials(prev => [newMat, ...prev]);

    if (isApiConnected) {
      if (file) {
        const fd = new FormData();
        fd.append('classId', clean.classId);
        fd.append('className', clean.className);
        fd.append('teacherName', clean.teacherName);
        fd.append('title', clean.title);
        fd.append('fileType', clean.fileType);
        fd.append('file', file);
        apiRequest('/api/materials', { method: 'POST', body: fd, isFormData: true })
          .then(() => hydrateFromBackend(false))
          .catch(() => undefined);
      } else {
        apiRequest('/api/materials', { method: 'POST', body: clean })
          .then(() => hydrateFromBackend(false))
          .catch(() => undefined);
      }
    }
  };

  const getMaterialDownloadUrl = (material: StudyMaterial): string => {
    if (isApiConnected && material.fileUrl && material.fileUrl !== '#') {
      return getApiUrl(`/api/materials/${material.id}/download`);
    }
    return '';
  };

  const sendMessage = (data: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMsg: ChatMessage = {
      ...data,
      id: `MSG${Date.now()}`,
      timestamp: 'Just now'
    };
    setMessages(prev => [...prev, newMsg]);

    if (isApiConnected) {
      apiRequest('/api/messages', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const updateSalaryStatus = (id: string, status: 'Paid' | 'Pending') => {
    setSalaries(prev => prev.map(sal => sal.id === id ? { ...sal, status, payoutDate: status === 'Paid' ? new Date().toISOString().split('T')[0] : undefined } : sal));
    if (isApiConnected) {
      apiRequest(`/api/salaries/${id}/status`, { method: 'POST', body: { status } }).catch(() => undefined);
    }
  };

  const submitEnrollmentRequest = (data: Omit<EnrollmentRequest, 'id' | 'date' | 'status'>): EnrollmentRequest => {
    const newReq: EnrollmentRequest = {
      ...data,
      id: `ENR${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };
    setEnrollments(prev => [newReq, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/enrollments', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }

    return newReq;
  };

  const approveEnrollmentRequest = (id: string) => {
    if (isApiConnected) {
      apiRequest(`/api/enrollments/${id}/approve`, { method: 'POST' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const rejectEnrollmentRequest = (id: string) => {
    setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status: 'Rejected' } : e));
    if (isApiConnected) {
      apiRequest(`/api/enrollments/${id}/reject`, { method: 'POST' }).catch(() => undefined);
    }
  };

  const addNotification = (data: Omit<SystemNotification, 'id' | 'date'>) => {
    const newNotif: SystemNotification = {
      ...data,
      id: `NOT${Date.now()}`,
      date: 'Today',
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);

    if (isApiConnected) {
      apiRequest('/api/notifications', { method: 'POST', body: data })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    if (isApiConnected) {
      apiRequest(`/api/notifications/${id}/read`, { method: 'POST' }).catch(() => undefined);
    }
  };

  const resetDemoData = () => {
    if (isApiConnected) {
      apiRequest('/api/settings/reset-demo', { method: 'POST' })
        .then(() => hydrateFromBackend(false))
        .catch(() => undefined);
    }
  };

  const totalStudents = backendStats ? backendStats.totalStudents : students.length;
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = backendStats ? backendStats.todayAttendance : attendance.filter(a => a.date === todayStr).length;
  const pendingFees = backendStats ? backendStats.pendingFees : fees.filter(f => f.status === 'Pending' || f.status === 'Overdue').length;
  const activeClasses = backendStats ? backendStats.activeClasses : classes.filter(c => c.status === 'Active').length;

  return (
    <AppContext.Provider
      value={{
        isApiConnected,
        activePortal,
        setActivePortal,
        loginPreferredRole,
        openLogin,
        adminTab,
        setAdminTab,
        studentTab,
        setStudentTab,
        teacherTab,
        setTeacherTab,
        isAdminAuthenticated,
        isTeacherAuthenticated,
        isStudentAuthenticated,
        adminSetupRequired,
        adminMustChangePassword,
        setupInitialAdmin,
        changePassword,
        loginAdmin,
        logoutAdmin,
        currentTeacher,
        loginTeacher,
        logoutTeacher,
        currentStudent,
        loginStudent,
        logoutStudent,
        institute,
        updateInstitute,
        students,
        teachers,
        classes,
        attendance,
        fees,
        notifications,
        remarks,
        examMarks,
        enrollments,
        assignments,
        submissions,
        studyMaterials,
        messages,
        salaries,
        addStudent,
        updateStudent,
        deleteStudent,
        markAttendance,
        batchMarkAttendance,
        recordFee,
        addClass,
        updateClass,
        deleteClass,
        addTeacher,
        deleteTeacher,
        addRemark,
        deleteRemark,
        addExamMark,
        deleteExamMark,
        addAssignment,
        submitAssignment,
        gradeSubmission,
        uploadMaterial,
        getMaterialDownloadUrl,
        sendMessage,
        updateSalaryStatus,
        submitEnrollmentRequest,
        approveEnrollmentRequest,
        rejectEnrollmentRequest,
        addNotification,
        markNotificationRead,
        selectedReceipt,
        setSelectedReceipt,
        stats: {
          totalStudents,
          todayAttendance,
          pendingFees,
          activeClasses
        },
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
