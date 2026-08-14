import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { Building2, Plus, Trash2, Edit3, Copy, Search, Globe, MapPin } from 'lucide-react';

export default function AdminCompaniesPage() {
  const { companies, addCompany, deleteCompany } = usePlacement();
  const [showModal, setShowModal] = useState(false);
  const [newComp, setNewComp] = useState({
    name: 'Oracle India',
    industry: 'Enterprise Software & Cloud',
    website: 'https://oracle.com',
    location: 'Bangalore / Hyderabad',
    tier: 'Tier 1 Dream',
    rule: {
      min_cgpa: 7.5,
      max_backlogs: 0,
      min_10th: 70,
      min_12th: 70,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology'],
      graduation_years: [2026]
    }
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addCompany(newComp);
    setShowModal(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight">Placement Drives & Recruiter Management</h1>
          <p className="text-xs text-slate-400">
            Add new corporate recruiting drives, configure minimum CGPAs, and set branch eligibility cutoffs.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
        >
          <Plus size={16} />
          <span>Add New Company Drive</span>
        </button>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((comp) => (
          <div
            key={comp.id}
            className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-white">{comp.name}</h3>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase">{comp.tier}</span>
                </div>

                <button
                  onClick={() => deleteCompany(comp.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">{comp.industry} • {comp.location}</p>

              {/* Rules Summary Card */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] space-y-1 text-slate-300">
                <p>Cutoff CGPA: <strong className="text-emerald-400">{comp.rule.min_cgpa}</strong></p>
                <p>Max Backlogs: <strong className="text-rose-400">{comp.rule.max_backlogs}</strong></p>
                <p className="truncate">Branches: {Array.isArray(comp.rule.eligible_branches) ? comp.rule.eligible_branches.join(', ') : comp.rule.eligible_branches}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <a href={comp.website} target="_blank" rel="noreferrer" className="text-blue-400 font-semibold hover:underline">
                Visit Website
              </a>
              <span className="text-[10px] text-slate-500 font-mono">ID: {comp.id}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Company Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="font-bold text-base text-white">Add Recruiter Drive & Criteria</h3>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Company Name</label>
                <input
                  type="text"
                  value={newComp.name}
                  onChange={(e) => setNewComp({ ...newComp, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Min CGPA Required</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newComp.rule.min_cgpa}
                    onChange={(e) => setNewComp({ ...newComp, rule: { ...newComp.rule, min_cgpa: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-400 font-bold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Max Allowed Backlogs</label>
                  <input
                    type="number"
                    value={newComp.rule.max_backlogs}
                    onChange={(e) => setNewComp({ ...newComp, rule: { ...newComp.rule, max_backlogs: Number(e.target.value) } })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-rose-400 font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  Add Recruiter Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
