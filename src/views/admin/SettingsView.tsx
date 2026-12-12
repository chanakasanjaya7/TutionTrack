import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Building,
  KeyRound,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { institute, updateInstitute, resetDemoData } = useApp();
  const [formData, setFormData] = useState({ ...institute });
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInstitute(formData);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Reset all demo students, attendance, and fees back to the original screenshot data?')) {
      resetDemoData();
      alert('Demo data restored to initial screenshot values!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            System Settings & Institute Profile
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure institute details and administrative credentials
          </p>
        </div>
      </div>

      {savedBanner && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Institute settings saved successfully!
        </div>
      )}

      {/* Institute Details Form */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="bg-[#2388dc] text-white px-5 py-3 flex items-center gap-2">
          <Building className="w-5 h-5" />
          <h2 className="font-bold text-sm">Tuition Institute Profile</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Institute Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Tagline / Motto
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={e => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Campus Address
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Principal / Director
              </label>
              <input
                type="text"
                value={formData.principal}
                onChange={e => setFormData({ ...formData, principal: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2 bg-[#2388dc] hover:bg-[#1a74c0] text-white font-bold rounded-lg shadow-2xs transition-colors"
            >
              Save Institute Profile
            </button>
          </div>
        </form>
      </div>

      {/* Admin Security Box */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-6 space-y-3">
        <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-amber-600" />
          Admin Dedicated Access Credentials
        </h3>
        <p className="text-xs text-slate-500">
          As requested, the administrator login portal is segregated from public visitors.
        </p>
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-slate-500">Dedicated Login URL: </span>
            <span className="font-mono font-bold text-sky-700">/admin/login</span>
          </div>
          <div>
            <span className="text-slate-500">Authentication: </span>
            <span className="font-semibold text-slate-800">Server-side verified session (password hashed)</span>
          </div>
        </div>
      </div>

      {/* Reset Demo Data */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-rose-600" />
            Reset Demo Data to Original Screenshot State
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Restores 245 Students, 120 Today's Attendance, 12 Pending Fees, and 15 Active Classes.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-lg transition-colors shrink-0"
        >
          Reset All Data
        </button>
      </div>
    </div>
  );
};
