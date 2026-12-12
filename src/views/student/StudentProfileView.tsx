import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Phone, Mail, MapPin, Calendar, BookOpen, CreditCard, ShieldCheck, Edit3, CheckCircle2 } from 'lucide-react';

export const StudentProfileView: React.FC = () => {
  const { currentStudent, updateStudent, institute } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(currentStudent);
  const [successBanner, setSuccessBanner] = useState(false);

  if (!currentStudent) return null;
  const student = currentStudent;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    updateStudent(formData);
    setIsEditing(false);
    setSuccessBanner(true);
    setTimeout(() => setSuccessBanner(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Student Profile & Personal Details
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Personal identification, guardian emergency contacts, and editable student profile
          </p>
        </div>

        <button
          onClick={() => {
            setFormData({ ...student });
            setIsEditing(!isEditing);
          }}
          className="px-4 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Edit3 className="w-4 h-4" />
          {isEditing ? 'Cancel Editing' : 'Edit Profile Details'}
        </button>
      </div>

      {successBanner && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Student profile updated successfully!
        </div>
      )}

      {isEditing && formData ? (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4 text-xs">
          <h3 className="font-bold text-sm text-slate-900 border-b pb-2 flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-sky-600" />
            Edit Profile Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                required
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                required
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Student Phone Number</label>
              <input
                type="text"
                value={formData.studentPhone}
                onChange={e => setFormData({ ...formData, studentPhone: e.target.value })}
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Residential Address</label>
              <textarea
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                rows={2}
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Guardian Name</label>
              <input
                type="text"
                value={formData.guardianName}
                onChange={e => setFormData({ ...formData, guardianName: e.target.value })}
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Guardian Phone Number</label>
              <input
                type="text"
                value={formData.guardianPhone}
                onChange={e => setFormData({ ...formData, guardianPhone: e.target.value })}
                className="w-full p-2.5 border rounded-lg bg-slate-50"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#2388dc] text-white font-bold rounded-lg hover:bg-[#1a74c0]"
            >
              Save Changes
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: ID Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="bg-[#2388dc] p-5 text-white text-center">
                <h3 className="font-extrabold text-base tracking-wide uppercase">{institute.name}</h3>
                <p className="text-[10px] text-sky-100 font-medium">STUDENT IDENTITY CARD</p>
              </div>

              <div className="p-6 text-center space-y-4">
                <div className="w-24 h-28 mx-auto rounded-xl border-2 border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                  {student.photoUrl ? (
                    <img src={student.photoUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-12 h-12 text-slate-400" />
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-lg text-slate-900">{student.firstName} {student.lastName}</h4>
                  <p className="text-xs text-slate-500 font-medium">{student.grade} - {student.stream || 'Science Stream'}</p>
                  <p className="font-mono font-bold text-sm text-sky-700 mt-1">{student.id}</p>
                </div>

                <div className="text-[11px] text-slate-500 border-t border-b border-slate-100 py-2.5 space-y-1 text-left">
                  <p><strong>Emergency:</strong> {student.guardianPhone}</p>
                  <p><strong>Enrolled:</strong> {student.enrolledDate}</p>
                  <p><strong>Gender:</strong> {student.gender}</p>
                </div>

                {/* Barcode representation */}
                <div className="pt-1">
                  <div className="h-9 bg-slate-900 rounded flex items-center justify-center text-white tracking-[0.25em] font-mono font-bold text-xs">
                    ||||| ||| ||||||| ||||
                  </div>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{student.barcode}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Breakdown */}
          <div className="lg:col-span-8 space-y-6">
            {/* Contact & Personal Information */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
                <User className="w-4 h-4 text-sky-600" />
                Personal & Contact Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5">Full Name:</span>
                  <span className="font-bold text-slate-900">{student.firstName} {student.lastName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Date of Birth:</span>
                  <span className="font-medium text-slate-800">{student.dob}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Student Mobile:</span>
                  <span className="font-mono text-slate-800">{student.studentPhone || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Email Address:</span>
                  <span className="font-medium text-slate-800">{student.email || 'N/A'}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 block mb-0.5">Residential Address:</span>
                  <span className="font-medium text-slate-800">{student.address || 'Nugegoda, Sri Lanka'}</span>
                </div>
              </div>
            </div>

            {/* Parent & Guardian Info */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Guardian & Emergency Contact
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5">Parent / Guardian:</span>
                  <span className="font-bold text-slate-900">{student.guardianName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Guardian Phone:</span>
                  <span className="font-mono font-bold text-emerald-700">{student.guardianPhone}</span>
                </div>
              </div>
            </div>

            {/* Registered Subjects */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 space-y-4">
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Enrolled Curriculum Subjects ({student.subjects?.length || 0})
              </h3>

              <div className="flex flex-wrap gap-2">
                {student.subjects?.map((sub, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-100"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
