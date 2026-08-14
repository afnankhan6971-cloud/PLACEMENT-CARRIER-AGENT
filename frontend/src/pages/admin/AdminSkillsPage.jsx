import React from 'react';
import { BrainCircuit, Plus, Tag } from 'lucide-react';

export default function AdminSkillsPage() {
  const categories = [
    { name: 'Programming', skills: ['JavaScript', 'Python', 'Java', 'C++'] },
    { name: 'Frontend', skills: ['React', 'TypeScript', 'HTML/CSS', 'Next.js'] },
    { name: 'Backend', skills: ['Node.js', 'Express', 'Django', 'Spring Boot'] },
    { name: 'Database', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
    { name: 'Cloud & DevOps', skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD Pipelines'] }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl text-white">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Skill Taxonomy Management</h1>
          <p className="text-xs text-slate-400">Manage technical categories, skill difficulties, and market priorities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <div key={i} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-emerald-400 border-b border-slate-800 pb-2">{cat.name}</h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {cat.skills.map((s, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
