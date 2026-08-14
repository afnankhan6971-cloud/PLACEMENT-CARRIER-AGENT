import React from 'react';
import { Pin } from 'lucide-react';

export default function AdminApplicationsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white space-y-1">
        <h1 className="text-2xl font-black tracking-tight">University Application Roster</h1>
        <p className="text-xs text-slate-400">Track company applications, interview invitations, and final offer selections across all departments.</p>
      </div>
    </div>
  );
}
