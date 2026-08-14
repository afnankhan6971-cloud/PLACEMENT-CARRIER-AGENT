import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { BellRing, Send, Clock, Trash2, CheckCircle2 } from 'lucide-react';

export default function AdminNotificationsPage() {
  const { notifications, addAnnouncement } = usePlacement();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetCohort, setTargetCohort] = useState('ALL');
  const [sentAlert, setSentAlert] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!title || !message) return;
    addAnnouncement(title, message);
    setTitle('');
    setMessage('');
    setSentAlert(true);
    setTimeout(() => setSentAlert(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div className="p-6 rounded-3xl bg-slate-900 border border-purple-500/30 shadow-xl text-white space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-[11px] font-bold uppercase tracking-wider">
          <BellRing size={13} />
          <span>Broadcast Engine</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight">Targeted Placement Announcements</h1>
        <p className="text-xs text-slate-400">
          Publish real-time push notifications to specific student cohorts, branches, or eligible applicants.
        </p>
      </div>

      {/* Broadcast Form */}
      <form onSubmit={handleSend} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        {sentAlert && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 size={18} />
            <span>Announcement broadcasted to student portals!</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Target Student Cohort</label>
          <select
            value={targetCohort}
            onChange={(e) => setTargetCohort(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-purple-400 focus:outline-none"
          >
            <option value="ALL">All Registered Students</option>
            <option value="CSE">Computer Science (CSE) Only</option>
            <option value="FINAL_YEAR">Final Year 2026 Batch Only</option>
            <option value="ELIGIBLE">TechNova Eligible Students Only</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Announcement Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. TCS Placement Drive Online Assessment Link Live"
            required
            className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Message Content</label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write explicit placement instructions..."
            required
            className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
          ></textarea>
        </div>

        <div className="flex items-center space-x-3 pt-2">
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all"
          >
            <Send size={16} />
            <span>Broadcast Now</span>
          </button>
        </div>
      </form>
    </div>
  );
}
