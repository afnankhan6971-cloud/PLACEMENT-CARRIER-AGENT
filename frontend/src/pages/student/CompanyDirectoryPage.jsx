import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { useAuth } from '../../contexts/AuthContext';
import { evaluateStudentEligibility } from '../../../../backend/src/services/eligibilityEngine.js';
import { Building2, Search, MapPin, Globe, CheckCircle2, XCircle, Filter, ExternalLink } from 'lucide-react';

export default function CompanyDirectoryPage() {
  const { companies } = usePlacement();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');

  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.industry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-blue-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight">Recruiting Companies Directory</h1>
          <p className="text-xs text-slate-400">
            Browse corporate placement recruiters, CGPA cutoffs, allowed backlogs, and active engineering drives.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company or industry..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((comp) => {
          const evalRes = evaluateStudentEligibility(user, comp.rule, comp.name);
          return (
            <div
              key={comp.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={comp.logo_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100'}
                      alt={comp.name}
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-800"
                    />
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">{comp.name}</h3>
                      <p className="text-[11px] text-slate-500">{comp.industry}</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    evalRes.eligible
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                  }`}>
                    {evalRes.eligible ? 'Eligible' : 'Not Eligible'}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {comp.description}
                </p>

                {/* Criteria Badges */}
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <span className="text-slate-400 block">Min CGPA:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{comp.rule.min_cgpa}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <span className="text-slate-400 block">Max Backlogs:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{comp.rule.max_backlogs} Allowed</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">{comp.location}</span>
                <a
                  href={comp.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1 text-xs font-bold text-blue-500 hover:underline"
                >
                  <span>Visit Careers</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
