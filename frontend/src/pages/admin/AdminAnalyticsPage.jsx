import React from 'react';
import { LineChart, BarChart3, PieChart, TrendingUp, Users, Building2, BrainCircuit } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const branchData = [
    { branch: 'Computer Science (CSE)', count: 520, eligiblePercent: 88, barColor: 'bg-[#3FA37C]' },
    { branch: 'Information Tech (IT)', count: 340, eligiblePercent: 85, barColor: 'bg-[#C9824B]' },
    { branch: 'Electronics (ECE)', count: 220, eligiblePercent: 74, barColor: 'bg-[#E09A63]' },
    { branch: 'Electrical (EEE)', count: 168, eligiblePercent: 68, barColor: 'bg-[#6FC6A0]' }
  ];

  const skillDemandData = [
    { skill: 'React.js', percentage: 92, category: 'Frontend' },
    { skill: 'JavaScript / TypeScript', percentage: 88, category: 'Language' },
    { skill: 'SQL & PostgreSQL', percentage: 84, category: 'Database' },
    { skill: 'Python', percentage: 78, category: 'Language' },
    { skill: 'AWS Cloud Services', percentage: 65, category: 'Cloud' },
    { skill: 'Docker Containers', percentage: 58, category: 'DevOps' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#17121C] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#3FA37C]/20 text-[#3FA37C] text-[11px] font-bold uppercase tracking-wider">
            <LineChart size={13} />
            <span>Placement Intelligence</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">University Analytics & Skill Demand Matrix</h1>
          <p className="text-xs text-[#A396A8]">
            Real-time branch eligibility ratios, average resume scores, and technical recruiter skill demands.
          </p>
        </div>
      </div>

      {/* Branch Statistics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Branch Eligibility Rates */}
        <div className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-md space-y-6">
          <h3 className="font-bold text-sm text-[#F8F3EA] flex items-center space-x-2">
            <Users className="text-[#3FA37C]" size={18} />
            <span>Branch-wise Placement Eligibility Rates</span>
          </h3>

          <div className="space-y-4">
            {branchData.map((b, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-[#EFE6D8]/90">
                  <span>{b.branch} ({b.count} Students)</span>
                  <span className="font-bold text-[#3FA37C]">{b.eligiblePercent}% Eligible</span>
                </div>
                <div className="h-3 w-full bg-[#17121C] rounded-full overflow-hidden border border-[#3A2D40]">
                  <div className={`h-full ${b.barColor} rounded-full transition-all duration-500`} style={{ width: `${b.eligiblePercent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recruiter Skill Demand */}
        <div className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-md space-y-6">
          <h3 className="font-bold text-sm text-[#F8F3EA] flex items-center space-x-2">
            <BrainCircuit className="text-[#C9824B]" size={18} />
            <span>Top Corporate Skill Demand Distribution</span>
          </h3>

          <div className="space-y-3">
            {skillDemandData.map((s, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#17121C] border border-[#3A2D40] flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-[#C9824B]/10 text-[#C9824B] font-bold text-[10px]">
                    {s.category}
                  </span>
                  <span className="font-bold text-[#F8F3EA]">{s.skill}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-[#2B2032] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#3FA37C] h-full rounded-full" style={{ width: `${s.percentage}%` }}></div>
                  </div>
                  <span className="font-bold text-[#3FA37C] w-10 text-right">{s.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
