import React from 'react';
import { useApp } from '../../context/AppContext';
import { Award, BookOpen, Calendar, CheckCircle2, FileText } from 'lucide-react';

export const StudentExamsView: React.FC = () => {
  const { currentStudent, examMarks } = useApp();
  if (!currentStudent) return null;
  const student = currentStudent;

  const studentExams = examMarks.filter(e => e.studentId === student.id);

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'B':
        return 'bg-sky-100 text-sky-800 border-sky-300';
      case 'C':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-2 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Exam Marks, Results & Academic Progress
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Term evaluation results, paper marks, and grading history for {student.firstName} {student.lastName}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Evaluations Published</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {studentExams.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Term tests and mock exams</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Average Percentage</p>
          <p className="text-3xl font-extrabold text-emerald-600 mt-2 font-mono tabular-nums">
            {studentExams.length > 0
              ? Math.round(
                  studentExams.reduce((acc, curr) => acc + (curr.marks / curr.maxMarks) * 100, 0) /
                    studentExams.length
                )
              : 0}
            %
          </p>
          <p className="text-xs text-emerald-700 mt-1">High academic standing</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Distinctions (A Grades)</p>
          <p className="text-3xl font-extrabold text-sky-700 mt-2 font-mono tabular-nums">
            {studentExams.filter(e => e.gradeLetter === 'A').length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Exceeded standard benchmark</p>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-sky-600" />
            Published Exam Paper Marks & Grades
          </h3>
          <span className="text-xs text-slate-400">Verified by Institute Directorate</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Evaluation / Exam Name</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Examiner / Teacher</th>
                <th className="py-3 px-4 text-right">Marks Obtained</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {studentExams.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No exam results published for this student yet.
                  </td>
                </tr>
              ) : (
                studentExams.map(ex => (
                  <tr key={ex.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">{ex.examName}</td>
                    <td className="py-3 px-4 font-semibold text-sky-700">{ex.subject}</td>
                    <td className="py-3 px-4 text-slate-600">{ex.teacherName}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold tabular-nums text-sm">
                      {ex.marks} <span className="text-slate-400 text-xs font-normal">/ {ex.maxMarks}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-3 py-0.5 rounded-full text-xs font-extrabold border ${getGradeBadge(
                          ex.gradeLetter
                        )}`}
                      >
                        {ex.gradeLetter}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-500">{ex.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
