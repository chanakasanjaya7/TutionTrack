import { Student, Teacher, TuitionClass, AttendanceRecord, FeePayment, SystemNotification, InstituteInfo } from '../types';

export const INITIAL_INSTITUTE: InstituteInfo = {
  name: "Sudarshi Institute",
  tagline: "Excellence in Tuition & Higher Education",
  address: "No. 45, Temple Road, Nugegoda, Sri Lanka",
  phone: "+94 11 282 4590 / +94 77 123 4567",
  email: "info@sudarshi-institute.lk",
  website: "www.sudarshi-institute.lk",
  principal: "Deshamanya Dr. S. Sudarshi",
  currency: "LKR"
};

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: "TCH001",
    name: "Mr. Sunil Perera",
    title: "Mr. Perera",
    subject: "Mathematics",
    grades: ["Grade 9", "Grade 10", "Grade 11"],
    phone: "+94 71 456 7890",
    email: "sunil.perera@sudarshi-institute.lk",
    qualification: "B.Sc. (Hons) Mathematics, PGDE (University of Colombo)"
  },
  {
    id: "TCH002",
    name: "Dr. Anura Silva",
    title: "Dr. Silva",
    subject: "Science",
    grades: ["Grade 10", "Grade 11"],
    phone: "+94 77 987 6543",
    email: "anura.silva@sudarshi-institute.lk",
    qualification: "Ph.D. in Molecular Biology, B.Sc. (First Class)"
  },
  {
    id: "TCH003",
    name: "Ms. Shanika Fernando",
    title: "Ms. Fernando",
    subject: "English",
    grades: ["Grade 9", "Grade 10", "Grade 11", "A/L General English"],
    phone: "+94 70 334 5566",
    email: "shanika.f@sudarshi-institute.lk",
    qualification: "BA in English Linguistics, Cambridge CELTA Certified"
  },
  {
    id: "TCH004",
    name: "Prof. Kalinga Bandara",
    title: "Prof. Bandara",
    subject: "A/L Physics",
    grades: ["Grade 12 (A/L)", "Grade 13 (A/L)"],
    phone: "+94 76 112 2334",
    email: "kalinga.bandara@sudarshi-institute.lk",
    qualification: "M.Sc., Ph.D. Physics (UK), Former Senior Lecturer"
  },
  {
    id: "TCH005",
    name: "Mr. Chaminda Wickramasinghe",
    title: "Mr. Wickramasinghe",
    subject: "A/L Chemistry",
    grades: ["Grade 12 (A/L)", "Grade 13 (A/L)"],
    phone: "+94 72 889 9001",
    email: "chaminda.w@sudarshi-institute.lk",
    qualification: "B.Sc. Chemistry Sp. (University of Peradeniya)"
  },
  {
    id: "TCH006",
    name: "Mrs. Nimali Jayasinghe",
    title: "Mrs. Jayasinghe",
    subject: "Sinhala Language & Literature",
    grades: ["Grade 9", "Grade 10", "Grade 11"],
    phone: "+94 77 665 4433",
    email: "nimali.j@sudarshi-institute.lk",
    qualification: "BA (Hons) Sinhala, M.Ed. (OUSL)"
  },
  {
    id: "TCH007",
    name: "Mr. Roshan De Alwis",
    title: "Mr. De Alwis",
    subject: "Commerce & Accounting",
    grades: ["Grade 10", "Grade 11", "Grade 12 (A/L)"],
    phone: "+94 71 887 6655",
    email: "roshan.alwis@sudarshi-institute.lk",
    qualification: "FCA, ACMA, B.Com (Sp.)"
  },
  {
    id: "TCH008",
    name: "Mr. Gayan Dissanayake",
    title: "Mr. Dissanayake",
    subject: "Information Technology (ICT)",
    grades: ["Grade 10", "Grade 11", "Grade 12 (A/L)"],
    phone: "+94 78 554 4332",
    email: "gayan.ict@sudarshi-institute.lk",
    qualification: "B.Sc. in Computer Science (UCSC), MCS"
  }
];

export const INITIAL_CLASSES: TuitionClass[] = [
  {
    id: "CLS001",
    subject: "Mathematics",
    teacherId: "TCH001",
    teacherName: "Mr. Perera",
    grade: "Grade 10",
    stream: "Science Stream",
    day: "Thursday",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    room: "Hall A-1",
    monthlyFee: 2500,
    status: "Active"
  },
  {
    id: "CLS002",
    subject: "Science",
    teacherId: "TCH002",
    teacherName: "Dr. Silva",
    grade: "Grade 10",
    stream: "Science Stream",
    day: "Thursday",
    startTime: "02:00 PM",
    endTime: "03:30 PM",
    room: "Science Lab 1",
    monthlyFee: 2500,
    status: "Active"
  },
  {
    id: "CLS003",
    subject: "English",
    teacherId: "TCH003",
    teacherName: "Ms. Fernando",
    grade: "Grade 10",
    stream: "All",
    day: "Thursday",
    startTime: "04:00 PM",
    endTime: "05:30 PM",
    room: "Hall B-2",
    monthlyFee: 2200,
    status: "Active"
  },
  {
    id: "CLS004",
    subject: "Science",
    teacherId: "TCH002",
    teacherName: "Dr. Silva",
    grade: "Grade 11",
    stream: "O/L Exam Focus",
    day: "Friday",
    startTime: "10:00 AM",
    endTime: "12:00 PM",
    room: "Main Auditorium",
    monthlyFee: 2600,
    status: "Active"
  },
  {
    id: "CLS005",
    subject: "Mathematics",
    teacherId: "TCH001",
    teacherName: "Mr. Perera",
    grade: "Grade 9",
    stream: "General",
    day: "Friday",
    startTime: "02:00 PM",
    endTime: "03:30 PM",
    room: "Hall A-2",
    monthlyFee: 2200,
    status: "Active"
  },
  {
    id: "CLS006",
    subject: "A/L Physics",
    teacherId: "TCH004",
    teacherName: "Prof. Bandara",
    grade: "Grade 12 (A/L)",
    stream: "Physical Science",
    day: "Friday",
    startTime: "04:00 PM",
    endTime: "06:30 PM",
    room: "Physics Lab Hall",
    monthlyFee: 3500,
    status: "Active"
  },
  {
    id: "CLS007",
    subject: "A/L Chemistry",
    teacherId: "TCH005",
    teacherName: "Mr. Wickramasinghe",
    grade: "Grade 12 (A/L)",
    stream: "Physical/Bio Science",
    day: "Saturday",
    startTime: "08:00 AM",
    endTime: "10:30 AM",
    room: "Chemistry Theatre",
    monthlyFee: 3500,
    status: "Active"
  },
  {
    id: "CLS008",
    subject: "Commerce & Accounting",
    teacherId: "TCH007",
    teacherName: "Mr. De Alwis",
    grade: "Grade 11",
    stream: "Commerce",
    day: "Saturday",
    startTime: "11:00 AM",
    endTime: "01:00 PM",
    room: "Hall C-1",
    monthlyFee: 2400,
    status: "Active"
  },
  {
    id: "CLS009",
    subject: "Information Technology (ICT)",
    teacherId: "TCH008",
    teacherName: "Mr. Dissanayake",
    grade: "Grade 10",
    stream: "General",
    day: "Saturday",
    startTime: "01:30 PM",
    endTime: "03:30 PM",
    room: "Computer Lab 1",
    monthlyFee: 2500,
    status: "Active"
  },
  {
    id: "CLS010",
    subject: "Sinhala Language",
    teacherId: "TCH006",
    teacherName: "Mrs. Jayasinghe",
    grade: "Grade 10",
    stream: "General",
    day: "Saturday",
    startTime: "04:00 PM",
    endTime: "05:30 PM",
    room: "Hall B-1",
    monthlyFee: 2000,
    status: "Active"
  },
  {
    id: "CLS011",
    subject: "History",
    teacherId: "TCH006",
    teacherName: "Mrs. Jayasinghe",
    grade: "Grade 10",
    stream: "General",
    day: "Sunday",
    startTime: "08:30 AM",
    endTime: "10:30 AM",
    room: "Hall B-2",
    monthlyFee: 2000,
    status: "Active"
  },
  {
    id: "CLS012",
    subject: "Combined Mathematics",
    teacherId: "TCH001",
    teacherName: "Mr. Perera",
    grade: "Grade 13 (A/L)",
    stream: "Physical Science",
    day: "Sunday",
    startTime: "11:00 AM",
    endTime: "01:30 PM",
    room: "Main Auditorium",
    monthlyFee: 3800,
    status: "Active"
  },
  {
    id: "CLS013",
    subject: "Biology Theory",
    teacherId: "TCH002",
    teacherName: "Dr. Silva",
    grade: "Grade 13 (A/L)",
    stream: "Biological Science",
    day: "Sunday",
    startTime: "02:00 PM",
    endTime: "04:30 PM",
    room: "Main Auditorium",
    monthlyFee: 3800,
    status: "Active"
  },
  {
    id: "CLS014",
    subject: "A/L Accounting",
    teacherId: "TCH007",
    teacherName: "Mr. De Alwis",
    grade: "Grade 13 (A/L)",
    stream: "Commerce",
    day: "Monday",
    startTime: "03:30 PM",
    endTime: "05:30 PM",
    room: "Hall C-2",
    monthlyFee: 3200,
    status: "Active"
  },
  {
    id: "CLS015",
    subject: "A/L ICT",
    teacherId: "TCH008",
    teacherName: "Mr. Dissanayake",
    grade: "Grade 12 (A/L)",
    stream: "Technology / Science",
    day: "Wednesday",
    startTime: "03:30 PM",
    endTime: "06:00 PM",
    room: "Computer Lab 1",
    monthlyFee: 3500,
    status: "Active"
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "STU2025001",
    firstName: "T.M.",
    lastName: "Dilshan",
    dob: "2009-04-12",
    gender: "Male",
    address: "No. 18/B, Circular Road, Maharagama",
    studentPhone: "077 234 5678",
    guardianName: "T.M. Gunawardena",
    guardianPhone: "071 890 1234",
    email: "dilshan.tm@gmail.com",
    grade: "Grade 10",
    stream: "Science Stream",
    subjects: ["Mathematics", "Science", "English", "Sinhala", "History", "ICT"],
    enrolledDate: "2024-01-15",
    status: "Active",
    monthlyFee: 8500,
    barcode: "STU2025001"
  },
  {
    id: "STU2025002",
    firstName: "Kavindu",
    lastName: "Senanayake",
    dob: "2008-08-20",
    gender: "Male",
    address: "24/1, High Level Road, Pannipitiya",
    studentPhone: "076 345 6789",
    guardianName: "N.K. Senanayake",
    guardianPhone: "077 456 7891",
    email: "kavindu.sena@gmail.com",
    grade: "Grade 11",
    stream: "O/L Exam Focus",
    subjects: ["Mathematics", "Science", "Commerce", "English"],
    enrolledDate: "2024-02-10",
    status: "Active",
    monthlyFee: 7500,
    barcode: "STU2025002"
  },
  {
    id: "STU2025003",
    firstName: "Rashmi",
    lastName: "Bandara",
    dob: "2009-11-05",
    gender: "Female",
    address: "102, Station Road, Nugegoda",
    studentPhone: "071 456 7892",
    guardianName: "M. Bandara",
    guardianPhone: "070 123 4567",
    email: "rashmi.bandara@gmail.com",
    grade: "Grade 10",
    stream: "Science Stream",
    subjects: ["Mathematics", "Science", "English", "ICT"],
    enrolledDate: "2024-01-18",
    status: "Active",
    monthlyFee: 7000,
    barcode: "STU2025003"
  },
  {
    id: "STU2025004",
    firstName: "Sachin",
    lastName: "Jayawardena",
    dob: "2007-03-14",
    gender: "Male",
    address: "56, Pagoda Road, Kotte",
    studentPhone: "078 678 9012",
    guardianName: "S. Jayawardena",
    guardianPhone: "077 678 9012",
    email: "sachin.j@gmail.com",
    grade: "Grade 12 (A/L)",
    stream: "Physical Science",
    subjects: ["Combined Mathematics", "A/L Physics", "A/L Chemistry"],
    enrolledDate: "2023-06-01",
    status: "Active",
    monthlyFee: 10800,
    barcode: "STU2025004"
  },
  {
    id: "STU2025005",
    firstName: "Minoli",
    lastName: "Karunaratne",
    dob: "2007-09-22",
    gender: "Female",
    address: "88, Mirihana, Nugegoda",
    studentPhone: "075 789 0123",
    guardianName: "H. Karunaratne",
    guardianPhone: "071 901 2345",
    email: "minoli.k@gmail.com",
    grade: "Grade 12 (A/L)",
    stream: "Biological Science",
    subjects: ["Biology Theory", "A/L Chemistry", "A/L Physics"],
    enrolledDate: "2023-06-10",
    status: "Active",
    monthlyFee: 10800,
    barcode: "STU2025005"
  },
  {
    id: "STU2025006",
    firstName: "Oshada",
    lastName: "Fernando",
    dob: "2010-02-17",
    gender: "Male",
    address: "15, School Avenue, Kohuwala",
    studentPhone: "077 890 1235",
    guardianName: "P. Fernando",
    guardianPhone: "076 234 5678",
    email: "oshada.f@gmail.com",
    grade: "Grade 9",
    stream: "General",
    subjects: ["Mathematics", "English", "Sinhala"],
    enrolledDate: "2024-03-01",
    status: "Active",
    monthlyFee: 5000,
    barcode: "STU2025006"
  },
  {
    id: "STU2025007",
    firstName: "Sanduni",
    lastName: "Perera",
    dob: "2008-12-30",
    gender: "Female",
    address: "41, Wijerama Junction, Gangodawila",
    studentPhone: "072 901 2346",
    guardianName: "L. Perera",
    guardianPhone: "077 345 6789",
    email: "sanduni.p@gmail.com",
    grade: "Grade 11",
    stream: "Commerce",
    subjects: ["Commerce & Accounting", "Mathematics", "English"],
    enrolledDate: "2024-01-20",
    status: "Active",
    monthlyFee: 6500,
    barcode: "STU2025007"
  },
  {
    id: "STU2025008",
    firstName: "Thisara",
    lastName: "Wijerathne",
    dob: "2006-05-18",
    gender: "Male",
    address: "77/4, Thalawathugoda Road, Madiwela",
    studentPhone: "071 012 3457",
    guardianName: "K. Wijerathne",
    guardianPhone: "078 456 7890",
    email: "thisara.w@gmail.com",
    grade: "Grade 13 (A/L)",
    stream: "Commerce",
    subjects: ["A/L Accounting", "Economics", "Business Studies"],
    enrolledDate: "2023-01-10",
    status: "Active",
    monthlyFee: 9000,
    barcode: "STU2025008"
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: "NOT001",
    title: "Class canceled: Grade 10 Maths",
    message: "Grade 10 Mathematics class scheduled for next Tuesday is rescheduled due to hall maintenance.",
    type: "warning",
    date: "Today",
    target: "all",
    isRead: false
  },
  {
    id: "NOT002",
    title: "New student registered: T.M.Dilshan",
    message: "New student registration STU2025001 has been enrolled to Grade 10 Science Stream.",
    type: "info",
    date: "Today",
    target: "admin",
    isRead: false
  },
  {
    id: "NOT003",
    title: "Fee Reminder",
    message: "November tuition fee is due on 25th October 2025.",
    type: "alert",
    date: "Today",
    target: "students",
    isRead: false
  },
  {
    id: "NOT004",
    title: "Class Update",
    message: "Science class on Friday will start 30 minutes early.",
    type: "info",
    date: "Yesterday",
    target: "students",
    isRead: false
  },
  {
    id: "NOT005",
    title: "Term Exam Timetable Published",
    message: "Mid-year revision mock tests for Grade 10 and Grade 11 commence next Monday.",
    type: "info",
    date: "2 days ago",
    target: "all",
    isRead: true
  }
];

export const INITIAL_FEES: FeePayment[] = [
  {
    id: "REC-2025-1042",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    month: "October 2025",
    amount: 8500,
    date: "2025-10-04",
    paymentMethod: "Cash",
    status: "Paid",
    collectedBy: "Admin / Sudarshi Counter 1"
  },
  {
    id: "REC-2025-1041",
    studentId: "STU2025002",
    studentName: "Kavindu Senanayake",
    grade: "Grade 11",
    month: "October 2025",
    amount: 7500,
    date: "2025-10-05",
    paymentMethod: "Card",
    status: "Paid",
    collectedBy: "Admin / Sudarshi Counter 1"
  },
  {
    id: "REC-2025-1040",
    studentId: "STU2025003",
    studentName: "Rashmi Bandara",
    grade: "Grade 10",
    month: "October 2025",
    amount: 7000,
    date: "2025-10-06",
    paymentMethod: "Cash",
    status: "Paid",
    collectedBy: "Admin / Sudarshi Counter 2"
  },
  {
    id: "REC-2025-1039",
    studentId: "STU2025004",
    studentName: "Sachin Jayawardena",
    grade: "Grade 12 (A/L)",
    month: "October 2025",
    amount: 10800,
    date: "2025-10-07",
    paymentMethod: "Online / Bank Transfer",
    status: "Paid",
    collectedBy: "System Online"
  },
  {
    id: "REC-2025-1038",
    studentId: "STU2025005",
    studentName: "Minoli Karunaratne",
    grade: "Grade 12 (A/L)",
    month: "October 2025",
    amount: 10800,
    date: "2025-10-10",
    paymentMethod: "Cash",
    status: "Paid",
    collectedBy: "Admin / Sudarshi Counter 1"
  },
  {
    id: "REC-2025-1037",
    studentId: "STU2025006",
    studentName: "Oshada Fernando",
    grade: "Grade 9",
    month: "October 2025",
    amount: 5000,
    date: "2025-10-15",
    paymentMethod: "Cash",
    status: "Pending",
    collectedBy: "Pending Collection"
  },
  {
    id: "REC-2025-1036",
    studentId: "STU2025007",
    studentName: "Sanduni Perera",
    grade: "Grade 11",
    month: "October 2025",
    amount: 6500,
    date: "2025-10-16",
    paymentMethod: "Cash",
    status: "Pending",
    collectedBy: "Pending Collection"
  },
  {
    id: "REC-2025-1035",
    studentId: "STU2025008",
    studentName: "Thisara Wijerathne",
    grade: "Grade 13 (A/L)",
    month: "October 2025",
    amount: 9000,
    date: "2025-10-18",
    paymentMethod: "Online / Bank Transfer",
    status: "Pending",
    collectedBy: "Pending Collection"
  }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: "ATT001",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    classId: "CLS001",
    className: "Mathematics - Mr. Perera",
    date: "2025-10-24",
    time: "09:55 AM",
    status: "Present"
  },
  {
    id: "ATT002",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    classId: "CLS002",
    className: "Science - Dr. Silva",
    date: "2025-10-24",
    time: "01:50 PM",
    status: "Present"
  },
  {
    id: "ATT003",
    studentId: "STU2025002",
    studentName: "Kavindu Senanayake",
    grade: "Grade 11",
    classId: "CLS004",
    className: "Science - Dr. Silva",
    date: "2025-10-24",
    time: "09:58 AM",
    status: "Present"
  },
  {
    id: "ATT004",
    studentId: "STU2025003",
    studentName: "Rashmi Bandara",
    grade: "Grade 10",
    classId: "CLS001",
    className: "Mathematics - Mr. Perera",
    date: "2025-10-24",
    time: "09:50 AM",
    status: "Present"
  },
  {
    id: "ATT005",
    studentId: "STU2025004",
    studentName: "Sachin Jayawardena",
    grade: "Grade 12 (A/L)",
    classId: "CLS006",
    className: "A/L Physics - Prof. Bandara",
    date: "2025-10-24",
    time: "03:52 PM",
    status: "Present"
  },
  {
    id: "ATT006",
    studentId: "STU2025006",
    studentName: "Oshada Fernando",
    grade: "Grade 9",
    classId: "CLS005",
    className: "Mathematics - Mr. Perera",
    date: "2025-10-24",
    time: "02:10 PM",
    status: "Late"
  }
];

export const INITIAL_EXAM_MARKS: import('../types').ExamMark[] = [
  {
    id: "EXM001",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    subject: "Mathematics",
    examName: "Term 2 Mid-Year Evaluation",
    marks: 88,
    maxMarks: 100,
    gradeLetter: "A",
    teacherId: "TCH001",
    teacherName: "Mr. Sunil Perera",
    date: "2025-10-15"
  },
  {
    id: "EXM002",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    subject: "Science",
    examName: "Term 2 Mid-Year Evaluation",
    marks: 82,
    maxMarks: 100,
    gradeLetter: "A",
    teacherId: "TCH002",
    teacherName: "Dr. Anura Silva",
    date: "2025-10-15"
  },
  {
    id: "EXM003",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    grade: "Grade 10",
    subject: "English",
    examName: "Term 2 Mid-Year Evaluation",
    marks: 75,
    maxMarks: 100,
    gradeLetter: "B",
    teacherId: "TCH003",
    teacherName: "Ms. Shanika Fernando",
    date: "2025-10-16"
  },
  {
    id: "EXM004",
    studentId: "STU2025002",
    studentName: "Kavindu Senanayake",
    grade: "Grade 11",
    subject: "Science",
    examName: "O/L Mock Paper 1",
    marks: 92,
    maxMarks: 100,
    gradeLetter: "A",
    teacherId: "TCH002",
    teacherName: "Dr. Anura Silva",
    date: "2025-10-18"
  }
];

export const INITIAL_REMARKS: import('../types').TeacherRemark[] = [
  {
    id: "REM001",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    teacherId: "TCH001",
    teacherName: "Mr. Sunil Perera",
    subject: "Mathematics",
    remark: "Excellent analytical skills shown in trigonometry test. Keep up the good work!",
    category: "Academic",
    date: "2025-10-20"
  },
  {
    id: "REM002",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    teacherId: "TCH002",
    teacherName: "Dr. Anura Silva",
    subject: "Science",
    remark: "Very active participation in biology lab session.",
    category: "Academic",
    date: "2025-10-21"
  }
];

export const INITIAL_ENROLLMENTS: import('../types').EnrollmentRequest[] = [
  {
    id: "ENR001",
    studentName: "Nimesh Karunasinghe",
    dob: "2010-06-14",
    gender: "Male",
    address: "12, Station Road, Nugegoda",
    studentPhone: "077 555 1234",
    guardianName: "Sunil Karunasinghe",
    guardianPhone: "071 444 5678",
    email: "nimesh.k@gmail.com",
    grade: "Grade 10",
    selectedClassId: "CLS001",
    selectedClassName: "Mathematics - Mr. Perera",
    date: "2025-10-23",
    status: "Pending"
  }
];

export const INITIAL_ASSIGNMENTS: import('../types').Assignment[] = [
  {
    id: "ASN001",
    classId: "CLS001",
    className: "Mathematics - Mr. Perera",
    teacherId: "TCH001",
    teacherName: "Mr. Sunil Perera",
    title: "Trigonometry Problem Set 3",
    description: "Solve all problems from pages 45 to 48 in the textbook and submit working notes.",
    dueDate: "2025-10-30",
    maxScore: 100,
    submissionsCount: 12
  },
  {
    id: "ASN002",
    classId: "CLS002",
    className: "Science - Dr. Silva",
    teacherId: "TCH002",
    teacherName: "Dr. Anura Silva",
    title: "Cell Structure & Microscope Lab Report",
    description: "Prepare a detailed lab report on plant cell osmosis observed during practical sessions.",
    dueDate: "2025-11-02",
    maxScore: 50,
    submissionsCount: 15
  }
];

export const INITIAL_SUBMISSIONS: import('../types').AssignmentSubmission[] = [
  {
    id: "SUB001",
    assignmentId: "ASN001",
    studentId: "STU2025001",
    studentName: "T.M.Dilshan",
    submittedDate: "2025-10-24",
    answerText: "Completed all 10 problems on trigonometry. Attached scanned working sheet.",
    status: "Graded",
    score: 95,
    feedback: "Outstanding work! Clear steps and neat diagrams."
  }
];

export const INITIAL_STUDY_MATERIALS: import('../types').StudyMaterial[] = [
  {
    id: "MAT001",
    classId: "CLS001",
    className: "Mathematics - Mr. Perera",
    teacherName: "Mr. Sunil Perera",
    title: "Trigonometry Quick Reference Guide.pdf",
    fileType: "PDF",
    fileUrl: "#",
    uploadDate: "2025-10-10"
  },
  {
    id: "MAT002",
    classId: "CLS002",
    className: "Science - Dr. Silva",
    teacherName: "Dr. Anura Silva",
    title: "Cell Biology Summary Notes.pdf",
    fileType: "Notes",
    fileUrl: "#",
    uploadDate: "2025-10-12"
  },
  {
    id: "MAT003",
    classId: "CLS006",
    className: "A/L Physics - Prof. Bandara",
    teacherName: "Prof. Kalinga Bandara",
    title: "Mechanics Past Paper Discussion 2024.pdf",
    fileType: "Past Paper",
    fileUrl: "#",
    uploadDate: "2025-10-15"
  }
];

export const INITIAL_MESSAGES: import('../types').ChatMessage[] = [
  {
    id: "MSG001",
    senderId: "STU2025001",
    senderName: "T.M.Dilshan",
    senderRole: "student",
    recipientId: "TCH001",
    message: "Sir, could you please explain question 7 from the trigonometry assignment?",
    timestamp: "Yesterday, 4:15 PM"
  },
  {
    id: "MSG002",
    senderId: "TCH001",
    senderName: "Mr. Sunil Perera",
    senderRole: "teacher",
    recipientId: "STU2025001",
    message: "Certainly Dilshan. Remember to use the sine rule ratio for triangle ABC first.",
    timestamp: "Yesterday, 5:30 PM"
  }
];

export const INITIAL_SALARIES: import('../types').TeacherSalary[] = [
  {
    id: "SAL001",
    teacherId: "TCH001",
    teacherName: "Mr. Sunil Perera",
    subject: "Mathematics",
    month: "October 2025",
    activeStudentsCount: 78,
    totalCollected: 195000,
    instituteCommission: 39000,
    netPayout: 156000,
    status: "Paid",
    payoutDate: "2025-10-25"
  },
  {
    id: "SAL002",
    teacherId: "TCH002",
    teacherName: "Dr. Anura Silva",
    subject: "Science",
    month: "October 2025",
    activeStudentsCount: 65,
    totalCollected: 169000,
    instituteCommission: 33800,
    netPayout: 135200,
    status: "Pending"
  },
  {
    id: "SAL003",
    teacherId: "TCH003",
    teacherName: "Ms. Shanika Fernando",
    subject: "English",
    month: "October 2025",
    activeStudentsCount: 52,
    totalCollected: 114400,
    instituteCommission: 22880,
    netPayout: 91520,
    status: "Pending"
  }
];



