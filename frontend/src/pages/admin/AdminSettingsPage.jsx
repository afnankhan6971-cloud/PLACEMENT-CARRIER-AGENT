import React from 'react';
import { Settings, ShieldCheck } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white space-y-1">
        <h1 className="text-2xl font-black tracking-tight">Admin System Settings</h1>
        <p className="text-xs text-slate-400">Manage Supabase RLS security policies, placement office roles, and API integrations.</p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-xs text-slate-300">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span>Supabase Service Role Access</span>
          <span className="text-emerald-400 font-bold">Secure RLS</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Placement Officer Role</span>
          <span className="text-blue-400 font-bold">Dr. Rajesh Verma (Head TPO)</span>
        </div>
      </div>
    </div>
  );
}
