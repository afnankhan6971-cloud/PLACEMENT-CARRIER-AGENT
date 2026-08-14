import React from 'react';
import { FileCheck, Shield, Award, AlertCircle } from 'lucide-react';

export default function AdminResumesPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white space-y-1">
        <h1 className="text-2xl font-black tracking-tight">Aggregated Resume Audit Analytics</h1>
        <p className="text-xs text-slate-400">
          Privacy-preserving overview of ATS scores, common missing technical keywords, and layout flags.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-400 font-semibold">Total Audited Resumes</p>
          <p className="text-3xl font-black text-white">1,420</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-400 font-semibold">Average ATS Score</p>
          <p className="text-3xl font-black text-emerald-400">76%</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-400 font-semibold">Common Missing Section</p>
          <p className="text-base font-bold text-amber-400">Measurable Quantifiable Metrics</p>
        </div>
      </div>
    </div>
  );
}
