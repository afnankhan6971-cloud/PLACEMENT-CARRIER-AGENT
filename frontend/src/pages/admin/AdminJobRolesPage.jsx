import React from 'react';
import { Briefcase, Plus, Trash2, Edit } from 'lucide-react';

export default function AdminJobRolesPage() {
  const jobRoles = [
    { id: 'j1', company: 'TechNova Solutions', role: 'Full Stack Developer', salary: '₹14 - 18 LPA', minCgpa: 7.5, skills: ['React', 'Node.js', 'PostgreSQL'] },
    { id: 'j2', company: 'CodeCraft Labs', role: 'Software Engineer - FinTech', salary: '₹22 - 28 LPA', minCgpa: 8.0, skills: ['C++', 'Java', 'System Design'] },
    { id: 'j3', company: 'DataSphere Systems', role: 'Data Analyst & Engineer', salary: '₹10 - 12 LPA', minCgpa: 7.0, skills: ['Python', 'SQL', 'Pandas'] }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight">Job Role Management</h1>
          <p className="text-xs text-slate-400">Add, edit, or remove technical job openings and required skill definitions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobRoles.map((j) => (
          <div key={j.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <span className="text-[10px] font-bold text-blue-400 uppercase">{j.company}</span>
            <h3 className="font-bold text-base text-white">{j.role}</h3>
            <p className="text-xs font-semibold text-emerald-400">{j.salary}</p>
            <div className="flex flex-wrap gap-1 pt-2">
              {j.skills.map((s, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-bold">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
