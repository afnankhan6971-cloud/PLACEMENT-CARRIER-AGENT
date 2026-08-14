import React from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { Rocket, CheckCircle2, Circle, Sparkles, BookOpen, Code, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CareerRoadmapPage() {
  const { roadmap, toggleMilestoneStatus } = usePlacement();

  const completedCount = roadmap.filter(m => m.status === 'Completed').length;
  const progressPercent = Math.round((completedCount / roadmap.length) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
            <Rocket size={13} />
            <span>Personalized Milestone Path</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">6-Month Placement Career Roadmap</h1>
          <p className="text-xs text-[#A396A8]">
            Structured development trajectory designed to prepare you for Tier 1 & Tier 2 corporate recruitment.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#C9824B]/10 border border-[#C9824B]/30 text-center">
          <p className="text-[10px] font-bold text-[#A396A8] uppercase">Roadmap Progress</p>
          <p className="text-2xl font-black text-[#C9824B]">{progressPercent}%</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-3">
        <div className="flex justify-between text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]">
          <span>Overall Milestone Completion ({completedCount} of 6 Months)</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="h-3 w-full bg-[#EFE6D8] dark:bg-[#17121C] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#C9824B] to-[#3FA37C] rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {/* Month Timeline Cards */}
      <div className="space-y-6">
        {roadmap.map((milestone, idx) => (
          <motion.div
            key={milestone.month}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className={`p-6 rounded-3xl border shadow-md transition-all ${
              milestone.status === 'Completed'
                ? 'bg-[#3FA37C]/10 border-[#3FA37C]/40'
                : milestone.status === 'In Progress'
                ? 'bg-[#2B2032] border-[#C9824B]/50 ring-1 ring-[#C9824B]/30 text-[#F8F3EA]'
                : 'bg-[#F7F1E7] dark:bg-[#211827] border-[#D8CEC1] dark:border-[#3A2D40]'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D8CEC1] dark:border-[#3A2D40] pb-4 mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm text-[#17121C] ${
                  milestone.status === 'Completed' ? 'bg-[#3FA37C]' : milestone.status === 'In Progress' ? 'bg-[#C9824B]' : 'bg-[#EFE6D8] dark:bg-[#17121C] text-[#625765] dark:text-[#A396A8]'
                }`}>
                  M{milestone.month}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#625765] dark:text-[#A396A8] uppercase">{milestone.title}</span>
                  <h3 className="font-bold text-base text-[#211A24] dark:text-[#F8F3EA]">{milestone.topic}</h3>
                </div>
              </div>

              {/* Status Toggle Button */}
              <button
                onClick={() => toggleMilestoneStatus(milestone.month)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  milestone.status === 'Completed'
                    ? 'bg-[#3FA37C]/20 text-[#3FA37C] border border-[#3FA37C]/30'
                    : milestone.status === 'In Progress'
                    ? 'bg-[#C9824B] text-[#17121C]'
                    : 'bg-[#EFE6D8] dark:bg-[#17121C] text-[#625765] dark:text-[#A396A8] border border-[#D8CEC1] dark:border-[#3A2D40]'
                }`}
              >
                {milestone.status === 'Completed' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                <span>{milestone.status}</span>
              </button>
            </div>

            {/* Sub-Tasks Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {milestone.tasks.map((task, tIdx) => (
                <div key={tIdx} className="p-3 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
                  <span className="text-[#C9824B] font-bold">•</span>
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
