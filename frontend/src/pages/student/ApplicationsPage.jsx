import React from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { ClipboardList, Plus, Building2, MapPin, DollarSign, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ApplicationsPage() {
  const { applications, updateApplicationStatus } = usePlacement();

  const statuses = [
    { id: 'Saved', title: 'Saved Jobs', color: 'border-slate-500 text-slate-400 bg-slate-500/10' },
    { id: 'Applied', title: 'Applied', color: 'border-blue-500 text-blue-400 bg-blue-500/10' },
    { id: 'Shortlisted', title: 'Shortlisted', color: 'border-purple-500 text-purple-400 bg-purple-500/10' },
    { id: 'Interview', title: 'Interview Round', color: 'border-amber-500 text-amber-400 bg-amber-500/10' },
    { id: 'Selected', title: 'Selected Offer 🎉', color: 'border-emerald-500 text-emerald-400 bg-emerald-500/10' },
    { id: 'Rejected', title: 'Not Selected', color: 'border-rose-500 text-rose-400 bg-rose-500/10' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-blue-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[11px] font-bold uppercase tracking-wider">
            <ClipboardList size={13} />
            <span>Kanban Application Tracker</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">My Placement Applications</h1>
          <p className="text-xs text-slate-400">
            Track interview schedules, shortlisted status, and corporate offer letters in real-time.
          </p>
        </div>
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 overflow-x-auto pb-6">
        {statuses.map((col) => {
          const colApps = applications.filter(a => a.status === col.id);
          return (
            <div
              key={col.id}
              className="p-4 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col h-full min-h-[500px] space-y-4"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${col.color}`}>
                  {col.title}
                </span>
                <span className="text-xs font-bold text-slate-400">{colApps.length}</span>
              </div>

              {/* Cards Container */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {colApps.map((app) => (
                  <motion.div
                    key={app.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md space-y-3"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 uppercase">{app.companyName}</span>
                      <h4 className="font-bold text-xs text-white leading-tight mt-0.5">{app.roleName}</h4>
                    </div>

                    <div className="text-[11px] text-slate-400 space-y-1">
                      <p className="flex items-center space-x-1">
                        <MapPin size={12} />
                        <span>{app.location}</span>
                      </p>
                      <p className="font-semibold text-emerald-400">{app.salary}</p>
                    </div>

                    {/* Status Change Selector */}
                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px]">
                      <span className="text-slate-500">Move Status:</span>
                      <select
                        value={app.status}
                        onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                        className="bg-slate-950 border border-slate-800 text-slate-300 font-bold rounded px-1.5 py-0.5 focus:outline-none"
                      >
                        {statuses.map(s => (
                          <option key={s.id} value={s.id}>{s.id}</option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                ))}

                {colApps.length === 0 && (
                  <div className="h-32 border border-dashed border-slate-800 rounded-2xl flex items-center justify-center text-[11px] text-slate-600">
                    No applications
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
