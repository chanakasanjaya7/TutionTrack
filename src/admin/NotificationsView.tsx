import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Send,
  AlertTriangle,
  Info,
  CheckCircle2,
  Users
} from 'lucide-react';

export const NotificationsView: React.FC = () => {
  const { notifications, addNotification } = useApp();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<'info' | 'warning' | 'alert' | 'success'>('warning');
  const [target, setTarget] = useState<'all' | 'students' | 'teachers'>('all');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    addNotification({
      title: title.trim(),
      message: message.trim(),
      type,
      target
    });

    setTitle('');
    setMessage('');
    setBroadcastSent(true);
    setTimeout(() => setBroadcastSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Notifications & Broadcasts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Send SMS/Portal announcements, class cancellation alerts, and fee reminders
          </p>
        </div>
      </div>

      {broadcastSent && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Broadcast notice published to Student/Parent and Admin dashboards!
        </div>
      )}

      {/* Broadcast Composer */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="bg-[#2388dc] text-white px-5 py-3 flex items-center gap-2">
          <Send className="w-5 h-5" />
          <h2 className="font-bold text-sm">Send Instant Notification / Broadcast</h2>
        </div>

        <form onSubmit={handleSend} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Notice Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Class canceled: Grade 10 Maths"
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Notice Type
              </label>
              <select
                value={type}
                onChange={e => setType(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
              >
                <option value="warning">Warning / Cancellation (Orange)</option>
                <option value="alert">Fee / Urgent Reminder (Red)</option>
                <option value="info">General Info / Update (Blue)</option>
                <option value="success">Success / Congratulations (Green)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Message Content *
              </label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Type the message to be displayed on Student and Parent portal..."
                rows={3}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Target Audience
              </label>
              <select
                value={target}
                onChange={e => setTarget(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="all">All (Students, Parents & Faculty)</option>
                <option value="students">Students & Parents Only</option>
                <option value="teachers">Teachers Only</option>
              </select>
              <p className="text-[10px] text-slate-400 mt-2">
                Sends both web push and updates the Parent/Student portal notifications feed.
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#2388dc] hover:bg-[#1a74c0] text-white font-bold rounded-lg shadow-2xs flex items-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              Publish Broadcast
            </button>
          </div>
        </form>
      </div>

      {/* Broadcast Log */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <Bell className="w-4 h-4 text-sky-600" />
            Notification Broadcast History
          </h3>
          <span className="text-xs text-slate-500 font-medium">({notifications.length} notices)</span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {notifications.map(n => (
            <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-lg mt-0.5 shrink-0 ${
                    n.type === 'alert'
                      ? 'bg-rose-100 text-rose-700'
                      : n.type === 'warning'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {n.type === 'alert' || n.type === 'warning' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Info className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                  <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-400">
                    <span>{n.date}</span>
                    <span>&middot;</span>
                    <span className="capitalize">Target: {n.target}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
