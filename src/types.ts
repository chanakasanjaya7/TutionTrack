export type UserRole = 'public' | 'admin' | 'teacher' | 'student';

export interface TeacherRemark {
  id: string;
  studentId: string;
  studentName: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  remark: string;
  category: 'Academic' | 'Behavior' | 'Attendance' | 'Reminder';
  date: string;
}

export interface Student {
  id: string; // e.g. "STU2025001"
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  studentPhone: string;
  guardianName: string;
  guardianPhone: string;
  email: string;
  grade: string; // e.g. "Grade 10"
  stream?: string; // e.g. "Science Stream", "Commerce", "Arts", "Maths", "Technology"
  subjects: string[]; // e.g. ["Mathematics", "Science", "English", "Sinhala", "History", "Commerce"]
  enrolledDate: string;
  photoUrl?: string;
  status: 'Active' | 'Inactive';
  monthlyFee: number;
  barcode: string;
}

export interface Teacher {
  id: string;
  name: string;
  title: string; // e.g. "Dr. Silva", "Mr. Perera"
  subject: string;
  grades: string[];
  phone: string;
  email: string;
  qualification: string;
  photoUrl?: string;
}

export interface TuitionClass {
  id: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  grade: string;
  stream?: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  startTime: string; // e.g. "10:00 AM"
  endTime: string;   // e.g. "11:30 AM"
  room: string;      // e.g. "Hall A", "Lab 2"
  monthlyFee: number; // in LKR
  status: 'Active' | 'Canceled' | 'Postponed';
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  classId: string;
  className: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm:ss
  status: 'Present' | 'Absent' | 'Late';
}

export interface FeePayment {
  id: string; // Receipt No e.g. "REC-2025-1042"
  studentId: string;
  studentName: string;
  grade: string;
  month: string; // e.g. "October 2025"
  amount: number; // in LKR
  date: string;
  paymentMethod: 'Cash' | 'Card' | 'Online / Bank Transfer';
  status: 'Paid' | 'Pending' | 'Overdue';
  collectedBy: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  date: string; // e.g. "Today", "Yesterday", or "2025-10-24"
  target: 'all' | 'students' | 'teachers' | 'admin';
  isRead?: boolean;
}

export interface ExamMark {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  subject: string;
  examName: string; // e.g. "Term 1 Evaluation 2025"
  marks: number; // e.g. 85
  maxMarks: number; // e.g. 100
  gradeLetter: 'A' | 'B' | 'C' | 'S' | 'W';
  teacherId: string;
  teacherName: string;
  date: string;
}

export interface EnrollmentRequest {
  id: string;
  studentName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  studentPhone: string;
  guardianName: string;
  guardianPhone: string;
  email: string;
  grade: string;
  selectedClassId: string;
  selectedClassName: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface InstituteInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  principal: string;
  currency: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedDate: string;
  fileUrl?: string;
  answerText?: string;
  status: 'Submitted' | 'Graded';
  score?: number;
  feedback?: string;
}

export interface Assignment {
  id: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
  submissionsCount: number;
}

export interface StudyMaterial {
  id: string;
  classId: string;
  className: string;
  teacherName: string;
  title: string;
  fileType: 'PDF' | 'Video' | 'Notes' | 'Past Paper';
  fileUrl: string;
  uploadDate: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'teacher' | 'admin';
  recipientId?: string; // 'all' or specific ID
  message: string;
  timestamp: string;
}

export interface TeacherSalary {
  id: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  month: string;
  activeStudentsCount: number;
  totalCollected: number;
  instituteCommission: number;
  netPayout: number;
  status: 'Paid' | 'Pending';
  payoutDate?: string;
}



