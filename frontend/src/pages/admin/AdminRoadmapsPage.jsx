import React from 'react';
import { Compass } from 'lucide-react';

export default function AdminRoadmapsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white space-y-1">
        <h1 className="text-2xl font-black tracking-tight">University Career Roadmap Templates</h1>
        <p className="text-xs text-slate-400">Configure standard 6-month placement progression templates for all engineering branches.</p>
      </div>
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
        Template active: Full Stack & Software Development Track (Months 1 to 6).
      </div>
    </div>
  );
}
