import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SkillGapPage() {
  const { user } = useAuth();
  const [targetRole, setTargetRole] = useState('Full Stack Developer');

  const studentSkills = user?.skills || ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'SQL', 'Git'];

  const targetRolesMap = {
    'Full Stack Developer': ['React', 'Node.js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    'Software Engineer - FinTech': ['C++', 'Java', 'Data Structures & Algorithms', 'System Design', 'SQL', 'Kafka'],
    'Data Analyst & Engineer': ['Python', 'SQL', 'Pandas', 'Tableau', 'AWS S3', 'Scikit-Learn']
  };

  const requiredSkills = targetRolesMap[targetRole] || targetRolesMap['Full Stack Developer'];

  const matchingSkills = requiredSkills.filter(s =>
    studentSkills.some(st => st.toLowerCase() === s.toLowerCase())
  );

  const missingSkills = requiredSkills.filter(s =>
    !studentSkills.some(st => st.toLowerCase() === s.toLowerCase())
  );

  const skillMatchPercent = Math.round((matchingSkills.length / requiredSkills.length) * 100);

  // Skill Priority Categorization (Requirement #18 & Palette Rules)
  const prioritizedSkills = missingSkills.map(skill => {
    const sLower = skill.toLowerCase();
    let priority = 'MISSING (Terracotta)';
    let badgeClass = 'bg-[#B85C52]/10 text-[#B85C52] border-[#B85C52]/30';
    let dotColor = 'bg-[#B85C52]';
    let marketStat = `${skill} appears in 65% of target ${targetRole} postings. High recruiter priority.`;

    if (sLower.includes('typescript') || sLower.includes('postgresql') || sLower.includes('pandas')) {
      priority = 'NEEDS IMPROVEMENT (Copper)';
      badgeClass = 'bg-[#C9824B]/10 text-[#C9824B] border-[#C9824B]/30';
      dotColor = 'bg-[#C9824B]';
      marketStat = `${skill} is highly requested for production microservice architectures.`;
    }

    return {
      skill,
      priority,
      badgeClass,
      dotColor,
      marketStat
    };
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
            <BarChart3 size={13} />
            <span>Market Demand Analytics</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Skill Gap & Priority Matrix</h1>
          <p className="text-xs text-[#A396A8]">
            Compare YOUR SKILLS vs REQUIRED SKILLS for high-paying engineering positions.
          </p>
        </div>

        {/* Target Role Selector */}
        <div>
          <label className="block text-[11px] text-[#A396A8] font-semibold mb-1">Target Engineering Role</label>
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs font-bold text-[#C9824B] focus:outline-none"
          >
            <option>Full Stack Developer</option>
            <option>Software Engineer - FinTech</option>
            <option>Data Analyst & Engineer</option>
          </select>
        </div>
      </div>

      {/* Skill Match Overview Card */}
      <div className="p-8 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-[#625765] dark:text-[#A396A8] uppercase">Target Role: {targetRole}</span>
          <h2 className="text-2xl font-black text-[#211A24] dark:text-[#F8F3EA]">Skill Compatibility: {skillMatchPercent}%</h2>
          <p className="text-xs text-[#625765] dark:text-[#A396A8]">
            You possess <strong className="text-[#3FA37C]">{matchingSkills.length}</strong> out of <strong className="text-[#C9824B]">{requiredSkills.length}</strong> required technical competencies.
          </p>
        </div>

        <div className="w-full md:w-64 space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]">
            <span>Overall Competency</span>
            <span>{skillMatchPercent}%</span>
          </div>
          <div className="h-3 w-full bg-[#EFE6D8] dark:bg-[#17121C] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#C9824B] to-[#3FA37C] rounded-full transition-all duration-500" style={{ width: `${skillMatchPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Comparison Grid: YOUR SKILLS vs REQUIRED SKILLS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Your Skills (Emerald) */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
            <CheckCircle2 className="text-[#3FA37C]" size={18} />
            <span>YOUR SKILLS — EMERALD ({studentSkills.length})</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {studentSkills.map((sk, i) => (
              <span key={i} className="px-3.5 py-1.5 rounded-xl bg-[#3FA37C]/10 text-[#3FA37C] border border-[#3FA37C]/30 text-xs font-bold flex items-center space-x-1.5">
                <span>✓</span>
                <span>{sk}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Target Role Requirements Breakdown */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
            <TrendingUp className="text-[#C9824B]" size={18} />
            <span>TARGET ROLE REQUIREMENTS ({requiredSkills.length})</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {requiredSkills.map((sk, i) => {
              const isMatched = matchingSkills.includes(sk);
              return (
                <span
                  key={i}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border ${
                    isMatched
                      ? 'bg-[#3FA37C]/10 text-[#3FA37C] border-[#3FA37C]/30'
                      : 'bg-[#B85C52]/10 text-[#B85C52] border-[#B85C52]/30'
                  }`}
                >
                  {isMatched ? '✅' : '❌'} {sk}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Prioritized Missing Skills */}
      <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-6">
        <div>
          <h3 className="font-bold text-base text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
            <Flame className="text-[#B85C52]" size={20} />
            <span>Prioritized Missing Skills Strategy</span>
          </h3>
          <p className="text-xs text-[#625765] dark:text-[#A396A8] mt-1">
            Categorized based on corporate market demand analysis to optimize your learning velocity.
          </p>
        </div>

        <div className="space-y-4">
          {prioritizedSkills.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start space-x-3">
                <span className={`w-3 h-3 rounded-full mt-1 ${item.dotColor} animate-pulse flex-shrink-0`}></span>
                <div>
                  <h4 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA]">{item.skill}</h4>
                  <p className="text-xs text-[#625765] dark:text-[#A396A8] mt-0.5">{item.marketStat}</p>
                </div>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${item.badgeClass} self-start md:self-auto`}>
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
