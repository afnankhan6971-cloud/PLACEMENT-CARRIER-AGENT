import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { usePlacement } from '../../contexts/PlacementContext';
import {
  GraduationCap,
  FileCheck,
  Briefcase,
  BarChart3,
  Rocket,
  ArrowRight,
  TrendingUp,
  Award,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { companies, resumes, applications } = usePlacement();
  const navigate = useNavigate();

  // Animated / Computed Stats
  const profileCompletion = 85;
  const resumeScore = resumes[0]?.score || 88;
  const placementReadiness = 82;
  const eligibleCompaniesCount = 5;
  const totalCompaniesCount = companies.length;
  const topJobMatch = 92;
  const skillsToImproveCount = 4;

  const quickActions = [
    {
      title: 'Check Eligibility',
      desc: 'See which corporate placement drives you qualify for right now.',
      icon: GraduationCap,
      color: 'text-[#C9824B]',
      bgColor: 'bg-[#C9824B]/10',
      route: '/student/eligibility'
    },
    {
      title: 'Analyze Resume',
      desc: 'Audit your resume ATS score and get actionable keyword improvements.',
      icon: FileCheck,
      color: 'text-[#3FA37C]',
      bgColor: 'bg-[#3FA37C]/10',
      route: '/student/resume-analyzer'
    },
    {
      title: 'Find Jobs',
      desc: 'Discover high-paying tech roles customized to your engineering branch.',
      icon: Briefcase,
      color: 'text-[#C9824B]',
      bgColor: 'bg-[#C9824B]/10',
      route: '/student/job-suggestions'
    },
    {
      title: 'Skill Gap Analysis',
      desc: 'Identify missing high-priority market skills vs target job roles.',
      icon: BarChart3,
      color: 'text-[#E09A63]',
      bgColor: 'bg-[#E09A63]/10',
      route: '/student/skill-gap'
    },
    {
      title: 'Career Roadmap',
      desc: 'Follow your step-by-step 6-month development milestone plan.',
      icon: Rocket,
      color: 'text-[#3FA37C]',
      bgColor: 'bg-[#3FA37C]/10',
      route: '/student/roadmap'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl relative overflow-hidden text-[#F8F3EA]">
        <div className="space-y-1 z-10">
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">
            Good Morning, {user?.name || 'Aarav'} 👋
          </h1>
          <p className="text-xs md:text-sm text-[#EFE6D8]/80 font-medium">
            Here’s your placement readiness overview for the <span className="text-[#C9824B] font-bold">{user?.graduation_year || 2026}</span> campus drive.
          </p>
        </div>

        <div className="flex items-center space-x-3 z-10">
          <button
            onClick={() => navigate('/student/eligibility')}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-lg shadow-[#C9824B]/20 transition-all hover:scale-105"
          >
            <GraduationCap size={16} />
            <span>Check Core Eligibility</span>
          </button>
        </div>
      </div>

      {/* Statistics Grid (Copper & Emerald Accents) */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[
          { label: 'Profile Completion', val: `${profileCompletion}%`, color: 'text-[#C9824B]', bg: 'bg-[#C9824B]/10' },
          { label: 'Resume Score', val: `${resumeScore}/100`, color: 'text-[#3FA37C]', bg: 'bg-[#3FA37C]/10' },
          { label: 'Placement Readiness', val: `${placementReadiness}%`, color: 'text-[#C9824B]', bg: 'bg-[#C9824B]/10' },
          { label: 'Eligible Companies', val: `${eligibleCompaniesCount}/${totalCompaniesCount}`, color: 'text-[#3FA37C]', bg: 'bg-[#3FA37C]/10' },
          { label: 'Job Match', val: `${topJobMatch}%`, color: 'text-[#E09A63]', bg: 'bg-[#E09A63]/10' },
          { label: 'Skills to Improve', val: `${skillsToImproveCount}`, color: 'text-[#B85C52]', bg: 'bg-[#B85C52]/10' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="p-4 rounded-2xl bg-[#211827] dark:bg-[#211827] bg-white border border-[#D8CEC1] dark:border-[#3A2D40] shadow-sm"
          >
            <div className={`w-8 h-8 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center font-bold text-xs mb-2`}>
              <TrendingUp size={16} />
            </div>
            <p className="text-xl font-black text-[#211A24] dark:text-[#F8F3EA] tracking-tight">{stat.val}</p>
            <p className="text-[11px] font-medium text-[#625765] dark:text-[#A396A8] mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions Cards Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-[#211A24] dark:text-[#F8F3EA] tracking-tight flex items-center space-x-2">
          <Sparkles size={18} className="text-[#C9824B]" />
          <span>Quick Actions</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
                onClick={() => navigate(action.route)}
                className="p-5 rounded-2xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md hover:shadow-xl hover:border-[#C9824B] cursor-pointer flex flex-col justify-between group transition-all"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl ${action.bgColor} ${action.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] group-hover:text-[#C9824B] transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-xs text-[#625765] dark:text-[#A396A8] mt-1 leading-relaxed">
                      {action.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D8CEC1] dark:border-[#3A2D40] flex items-center justify-between text-xs font-bold text-[#211A24] dark:text-[#F8F3EA] group-hover:text-[#C9824B]">
                  <span>Explore Now</span>
                  <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recent Applications & Target Drive Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Tracker Preview */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA]">Active Placement Applications</h3>
            <button onClick={() => navigate('/student/applications')} className="text-xs font-semibold text-[#C9824B] hover:underline">
              View Kanban Board →
            </button>
          </div>

          <div className="space-y-3">
            {applications.slice(0, 3).map((app, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-[#211A24] dark:text-[#F8F3EA]">{app.companyName}</h4>
                  <p className="text-[11px] text-[#625765] dark:text-[#A396A8]">{app.roleName} • {app.location}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                  app.status === 'Interview' ? 'bg-[#C9824B]/10 text-[#C9824B] border border-[#C9824B]/20' :
                  app.status === 'Shortlisted' ? 'bg-[#3FA37C]/10 text-[#3FA37C] border border-[#3FA37C]/20' :
                  'bg-[#2B2032] text-[#E09A63] border border-[#3A2D40]'
                }`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Readiness Breakdown */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA]">Readiness Calculation Matrix</h3>
            <span className="text-xs font-bold text-[#3FA37C] bg-[#3FA37C]/10 px-2.5 py-1 rounded-full border border-[#3FA37C]/20">
              82% Overall Score
            </span>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Academic Cutoffs (CGPA 8.2)', percent: 90, barColor: 'bg-[#3FA37C]' },
              { name: 'ATS Resume Scoring', percent: 88, barColor: 'bg-[#C9824B]' },
              { name: 'Target Skill Match', percent: 75, barColor: 'bg-[#E09A63]' },
              { name: 'Career Roadmap Progress', percent: 66, barColor: 'bg-[#6FC6A0]' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-[#211A24] dark:text-[#F8F3EA]">
                  <span>{item.name}</span>
                  <span>{item.percent}%</span>
                </div>
                <div className="h-2 w-full bg-[#EFE6D8] dark:bg-[#17121C] rounded-full overflow-hidden">
                  <div className={`h-full ${item.barColor} rounded-full transition-all duration-500`} style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
