import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Building2,
  CheckCircle2,
  Award,
  Pin,
  TrendingUp,
  SlidersHorizontal,
  BellRing,
  Plus,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Total Students Roster', val: '1,248', color: 'text-[#3FA37C]', bg: 'bg-[#3FA37C]/10' },
    { label: 'Recruiter Companies', val: '42', color: 'text-[#C9824B]', bg: 'bg-[#C9824B]/10' },
    { label: 'Eligibility Checks Run', val: '8,942', color: 'text-[#E09A63]', bg: 'bg-[#E09A63]/10' },
    { label: 'Average Resume Score', val: '76%', color: 'text-[#3FA37C]', bg: 'bg-[#3FA37C]/10' },
    { label: 'Total Applications', val: '5,231', color: 'text-[#C9824B]', bg: 'bg-[#C9824B]/10' },
    { label: 'Selected / Placed Students', val: '312', color: 'text-[#6FC6A0]', bg: 'bg-[#3FA37C]/10' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Admin Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#17121C] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#3FA37C]/20 text-[#3FA37C] text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck size={13} />
            <span>Training & Placement Officer Suite</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">University Placement Command Center</h1>
          <p className="text-xs text-[#A396A8]">
            Configure recruiter eligibility criteria, audit student readiness metrics, and publish announcements.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/admin/eligibility-rules')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-lg transition-all hover:scale-105"
          >
            <SlidersHorizontal size={16} />
            <span>Rule Builder</span>
          </button>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {stats.map((st, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="p-4 rounded-2xl bg-[#211827] border border-[#3A2D40] shadow-md space-y-2"
          >
            <div className={`w-8 h-8 rounded-xl ${st.bg} ${st.color} flex items-center justify-center font-bold text-xs`}>
              <TrendingUp size={16} />
            </div>
            <p className="text-2xl font-black text-[#F8F3EA]">{st.val}</p>
            <p className="text-[11px] font-medium text-[#A396A8]">{st.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Admin Quick Action Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          onClick={() => navigate('/admin/companies')}
          className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] hover:border-[#C9824B]/60 shadow-md cursor-pointer transition-all hover:-translate-y-1 space-y-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#C9824B]/10 text-[#C9824B] flex items-center justify-center">
            <Building2 size={24} />
          </div>
          <div>
            <h3 className="font-bold text-base text-[#F8F3EA] group-hover:text-[#C9824B] transition-colors">
              Manage Recruiting Companies
            </h3>
            <p className="text-xs text-[#A396A8] mt-1">Add new corporate drives, set cutoffs, and edit branch eligibility lists.</p>
          </div>
          <div className="flex items-center space-x-1 text-xs font-bold text-[#C9824B] pt-2">
            <span>Manage Drives</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => navigate('/admin/eligibility-rules')}
          className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] hover:border-[#3FA37C]/60 shadow-md cursor-pointer transition-all hover:-translate-y-1 space-y-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#3FA37C]/10 text-[#3FA37C] flex items-center justify-center">
            <SlidersHorizontal size={24} />
          </div>
          <div>
            <h3 className="font-bold text-base text-[#F8F3EA] group-hover:text-[#3FA37C] transition-colors">
              Visual Rule Builder
            </h3>
            <p className="text-xs text-[#A396A8] mt-1">Configure complex logical conditions (CGPA AND Backlogs AND Branch IN).</p>
          </div>
          <div className="flex items-center space-x-1 text-xs font-bold text-[#3FA37C] pt-2">
            <span>Edit Criteria Rules</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => navigate('/admin/notifications')}
          className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] hover:border-[#E09A63]/60 shadow-md cursor-pointer transition-all hover:-translate-y-1 space-y-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#E09A63]/10 text-[#E09A63] flex items-center justify-center">
            <BellRing size={24} />
          </div>
          <div>
            <h3 className="font-bold text-base text-[#F8F3EA] group-hover:text-[#E09A63] transition-colors">
              Targeted Announcements
            </h3>
            <p className="text-xs text-[#A396A8] mt-1">Broadcast placement notifications to specific branches or eligible cohorts.</p>
          </div>
          <div className="flex items-center space-x-1 text-xs font-bold text-[#E09A63] pt-2">
            <span>Send Announcement</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
