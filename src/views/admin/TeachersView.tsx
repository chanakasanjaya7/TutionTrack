import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  PlusCircle,
  Phone,
  Mail,
  BookOpen,
  Trash2,
  X,
  Award
} from 'lucide-react';

export const TeachersView: React.FC = () => {
  const { teachers, addTeacher, deleteTeacher, classes, activePortal } = useApp();
  const isAdmin = activePortal === 'admin';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    subject: '',
    phone: '',
    email: '',
    qualification: '',
    gradesStr: 'Grade 10, Grade 11'
  });

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.subject.trim()) return;

    addTeacher({
      name: formData.name.trim(),
      title: formData.title.trim() || `Mr./Ms. ${formData.name.split(' ').pop()}`,
      subject: formData.subject.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      qualification: formData.qualification.trim() || 'Degree / Diploma in Education',
      grades: formData.gradesStr.split(',').map(s => s.trim())
    });

    setIsModalOpen(false);
    setFormData({
      name: '',
      title: '',
      subject: '',
      phone: '',
      email: '',
      qualification: '',
      gradesStr: 'Grade 10, Grade 11'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Teachers & Faculty
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Lecturer profiles, assigned subjects, and teaching allocations
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-2 self-start sm:self-auto transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Teacher
          </button>
        )}
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {teachers.map(teacher => {
          const teacherClasses = classes.filter(c => c.teacherId === teacher.id);
          return (
            <div
              key={teacher.id}
              className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-5 flex flex-col justify-between hover:shadow-md transition-shadow relative group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-lg border border-sky-200 shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{teacher.name}</h3>
                      <p className="text-xs text-sky-700 font-semibold">{teacher.subject}</p>
                    </div>
                  </div>

                  {isAdmin && (
                    <button
                      onClick={() => {
                        if (confirm(`Remove teacher ${teacher.name}?`)) {
                          deleteTeacher(teacher.id);
                        }
                      }}
                      title="Remove Teacher"
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="truncate">{teacher.qualification}</span>
                  </div>
                  {teacher.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono">{teacher.phone}</span>
                    </div>
                  )}
                  {teacher.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{teacher.email}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-[11px] font-semibold text-slate-500 mb-1.5 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-sky-600" />
                    Teaching Classes:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {teacher.grades.map((g, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Teacher ID: <strong className="font-mono text-slate-600">{teacher.id}</strong></span>
                <span className="text-emerald-700 font-semibold">{teacherClasses.length} Active Classes</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Teacher Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="bg-[#2388dc] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-base">Add New Teacher</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTeacher} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Mr. Sunil Perera"
                  required
                  className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Display Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Mr. Perera"
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Subject *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Mathematics"
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Academic Qualification</label>
                <input
                  type="text"
                  value={formData.qualification}
                  onChange={e => setFormData({ ...formData, qualification: e.target.value })}
                  placeholder="e.g. B.Sc. (Hons) Mathematics, PGDE"
                  className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+94 71 ..."
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="teacher@sudarshi.lk"
                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Grades Taught (comma separated)</label>
                <input
                  type="text"
                  value={formData.gradesStr}
                  onChange={e => setFormData({ ...formData, gradesStr: e.target.value })}
                  placeholder="Grade 9, Grade 10, Grade 11"
                  className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2388dc] text-white font-bold rounded-lg hover:bg-[#1a74c0]"
                >
                  Save Teacher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
