import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import confetti from 'canvas-confetti';
import {
  List,
  GraduationCap,
  Upload,
  User,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const StudentRegistrationView: React.FC = () => {
  const { addStudent, setAdminTab } = useApp();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    address: '',
    studentPhone: '',
    guardianName: '',
    guardianPhone: '',
    email: '',
    grade: 'Grade 10',
    stream: 'Science Stream',
    monthlyFee: 8500,
    photoUrl: ''
  });

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    'Mathematics',
    'Science',
    'English'
  ]);

  const [photoFile, setPhotoFile] = useState<File | undefined>(undefined);
  const [registeredStudentId, setRegisteredStudentId] = useState<string | null>(null);
  const [temporaryPassword, setTemporaryPassword] = useState<string | null>(null);
  const [error, setError] = useState('');

  const availableSubjects = [
    'Mathematics',
    'Science',
    'English',
    'Sinhala Language',
    'History',
    'ICT',
    'Commerce & Accounting',
    'A/L Physics',
    'A/L Chemistry',
    'Combined Mathematics',
    'Biology Theory',
    'A/L Accounting',
    'Economics'
  ];

  const handleSubjectToggle = (subj: string) => {
    if (selectedSubjects.includes(subj)) {
      setSelectedSubjects(selectedSubjects.filter(s => s !== subj));
    } else {
      setSelectedSubjects([...selectedSubjects, subj]);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');

  if (!formData.firstName.trim() || !formData.lastName.trim()) {
    setError('First Name and Last Name are required.');
    return;
  }

  if (!formData.dob) {
    setError('Date of Birth is required.');
    return;
  }

  if (!formData.guardianPhone.trim()) {
    setError('Guardian Phone Number is required for emergency contact.');
    return;
  }

  try {
    const result = await addStudent({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      dob: formData.dob,
      gender: formData.gender,
      address: formData.address.trim(),
      studentPhone: formData.studentPhone.trim(),
      guardianName: formData.guardianName.trim() || 'Parent / Guardian',
      guardianPhone: formData.guardianPhone.trim(),
      email: formData.email.trim(),
      grade: formData.grade,
      stream: formData.stream,
      subjects: selectedSubjects,
      monthlyFee: Number(formData.monthlyFee) || 5000,
      photoUrl: formData.photoUrl || undefined,
      photoFile
    });

    setRegisteredStudentId(result.student.id);
    setTemporaryPassword(result.temporaryPassword || null);

    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  } catch (err: any) {
    setError(err?.message || 'Failed to register student.');
  }
};


  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      dob: '',
      gender: 'Male',
      address: '',
      studentPhone: '',
      guardianName: '',
      guardianPhone: '',
      email: '',
      grade: 'Grade 10',
      stream: 'Science Stream',
      monthlyFee: 8500,
      photoUrl: ''
    });
    setPhotoFile(undefined);
    setSelectedSubjects(['Mathematics', 'Science', 'English']);
    setRegisteredStudentId(null);
    setError('');
  };

  return (
    <div className="space-y-6">
      {/* Header matching screenshot image_b370d180.png */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="text-slate-800">
                <User className="w-7 h-7 inline-block text-slate-800" />
              </span>
              Student Registration
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Add new students to the tuition institute
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAdminTab('manage-students')}
          className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg shadow-2xs hover:bg-slate-50 transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <List className="w-4 h-4 text-slate-600" />
          View All Students
        </button>
      </div>

      {/* Success Banner if newly registered */}
      {registeredStudentId && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-emerald-900">
                Student Registered Successfully!
              </p>
              <p className="text-xs text-emerald-700 mt-0.5">
                Assigned Student ID: <strong className="font-mono text-base">{registeredStudentId}</strong>

{temporaryPassword && (
  <span className="block mt-2">
    Temporary Password:{' '}
    <strong className="font-mono text-base">{temporaryPassword}</strong>
  </span>
)}

<span className="block mt-1">
  Barcode generated and student is ready for class attendance.
</span>

              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setAdminTab('manage-students')}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold"
            >
              Go to Students List
            </button>
            <button
              onClick={handleReset}
              className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 rounded-lg text-xs font-semibold hover:bg-emerald-50"
            >
              Register Another
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Student Information matching screenshot header */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="bg-[#2388dc] text-white px-5 py-3 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            <h2 className="font-bold text-sm">Student Information</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Photo Box matching screenshot */}
              <div className="md:col-span-3 flex flex-col items-center justify-start">
                <div className="w-36 h-44 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-3 text-slate-400 relative overflow-hidden group">
                  {formData.photoUrl ? (
                    <img
                      src={formData.photoUrl}
                      alt="Student Preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                      <User className="w-10 h-10" />
                    </div>
                  )}
                </div>

                <label className="mt-3 cursor-pointer">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Photo
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Fields Grid matching screenshot */}
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Enter first name"
                    required
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Enter last name"
                    required
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.dob}
                      onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      required
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.gender}
                    onChange={e => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Contact Information matching screenshot left-indicator */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-sky-600 pl-3">
            <h2 className="font-bold text-sm text-slate-800">Contact Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Address
              </label>
              <textarea
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter full address"
                rows={2}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Phone No
              </label>
              <input
                type="tel"
                value={formData.studentPhone}
                onChange={e => setFormData({ ...formData, studentPhone: e.target.value })}
                placeholder="Enter student phone number"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Guardian Phone No <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={formData.guardianPhone}
                onChange={e => setFormData({ ...formData, guardianPhone: e.target.value })}
                placeholder="Enter parent/guardian phone"
                required
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Guardian Name
              </label>
              <input
                type="text"
                value={formData.guardianName}
                onChange={e => setFormData({ ...formData, guardianName: e.target.value })}
                placeholder="Enter parent or guardian full name"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@example.com"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Academic & Subject Selection */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
          <div className="flex items-center gap-2 border-l-4 border-sky-600 pl-3">
            <h2 className="font-bold text-sm text-slate-800">Academic & Subject Enrollment</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Grade <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.grade}
                onChange={e => setFormData({ ...formData, grade: e.target.value })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Grade 6">Grade 6</option>
                <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11 (O/L)</option>
                <option value="Grade 12 (A/L)">Grade 12 (A/L)</option>
                <option value="Grade 13 (A/L)">Grade 13 (A/L)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Stream
              </label>
              <select
                value={formData.stream}
                onChange={e => setFormData({ ...formData, stream: e.target.value })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Science Stream">Science Stream</option>
                <option value="Physical Science (Maths)">Physical Science (Maths)</option>
                <option value="Biological Science">Biological Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
                <option value="Technology">Technology</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Monthly Tuition Fee (LKR)
              </label>
              <input
                type="number"
                value={formData.monthlyFee}
                onChange={e => setFormData({ ...formData, monthlyFee: Number(e.target.value) })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Select Enrolled Subjects:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
              {availableSubjects.map(sub => {
                const checked = selectedSubjects.includes(sub);
                return (
                  <button
                    type="button"
                    key={sub}
                    onClick={() => handleSubjectToggle(sub)}
                    className={`p-2 rounded-lg border text-left transition-colors flex items-center justify-between ${
                      checked
                        ? 'bg-sky-50 border-sky-300 text-sky-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{sub}</span>
                    <span
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] ${
                        checked ? 'bg-sky-600 text-white' : 'border border-slate-300'
                      }`}
                    >
                      {checked && '✓'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Reset Form
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 text-xs font-bold text-white bg-[#2388dc] hover:bg-[#1a74c0] rounded-lg shadow-sm transition-colors flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Register Student
          </button>
        </div>
      </form>
    </div>
  );
};
