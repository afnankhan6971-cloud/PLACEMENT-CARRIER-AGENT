import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Briefcase,
  BarChart3,
  Rocket,
  ArrowRight,
  Sparkles,
  Users,
  Building2,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#17121C] text-[#F8F3EA] overflow-x-hidden">
      {/* Landing Navbar */}
      <header className="border-b border-[#3A2D40] bg-[#17121C]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C9824B] flex items-center justify-center text-[#17121C] font-bold text-xl shadow-lg shadow-[#C9824B]/20">
              🎓
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#F8F3EA]">PLACEMENT</span>
              <span className="text-[#C9824B] font-semibold text-xs block -mt-1 tracking-widest uppercase">Assistant Platform</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-semibold text-[#EFE6D8] hover:text-[#C9824B] transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] text-xs font-bold shadow-lg shadow-[#C9824B]/20 transition-all hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-6 max-w-7xl mx-auto text-center">
        {/* Subtle Radial Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9824B]/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-[#3FA37C]/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#211827] border border-[#3A2D40] text-[#E09A63] text-xs font-semibold mb-6"
        >
          <Sparkles size={14} className="text-[#C9824B]" />
          <span>Next-Gen Placement Eligibility Engine & Career Preparation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black tracking-tight text-[#F8F3EA] max-w-4xl mx-auto leading-tight"
        >
          Your Placement Journey <br />
          <span className="text-[#E09A63] font-serif italic">
            Starts & Succeeds Here.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base md:text-lg text-[#EFE6D8]/80 max-w-2xl mx-auto leading-relaxed"
        >
          Determine company placement eligibility deterministically, analyze ATS resume scores, bridge skill gaps, and follow custom roadmaps to land your dream offer.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => navigate('/student/dashboard')}
            className="flex items-center space-x-2 px-8 py-4 rounded-2xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-sm shadow-xl shadow-[#C9824B]/20 transition-all hover:scale-105"
          >
            <span>👨🎓 Launch Student Portal</span>
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center space-x-2 px-8 py-4 rounded-2xl bg-[#211827] hover:bg-[#2B2032] border border-[#C9824B]/50 text-[#E09A63] font-bold text-sm transition-all hover:scale-105"
          >
            <span>🛡️ Launch Admin Portal</span>
            <ShieldCheck size={16} />
          </button>
        </motion.div>

        {/* Hero Features Preview */}
        <div className="mt-20 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-[#17121C] border border-[#3A2D40]">
              <p className="text-[11px] text-[#A396A8] font-medium">Core Feature</p>
              <p className="font-bold text-sm text-[#E09A63] mt-1">Eligibility Engine</p>
              <p className="text-[10px] text-[#625765] mt-1">Instant criteria pass/fail evaluation</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#17121C] border border-[#3A2D40]">
              <p className="text-[11px] text-[#A396A8] font-medium">ATS Scoring</p>
              <p className="font-bold text-sm text-[#3FA37C] mt-1">Resume Analyzer</p>
              <p className="text-[10px] text-[#625765] mt-1">Truthful actionable recommendations</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#17121C] border border-[#3A2D40]">
              <p className="text-[11px] text-[#A396A8] font-medium">Market Priority</p>
              <p className="font-bold text-sm text-[#C9824B] mt-1">Skill Gap Analysis</p>
              <p className="text-[10px] text-[#625765] mt-1">High/Med/Low skill classification</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#17121C] border border-[#3A2D40]">
              <p className="text-[11px] text-[#A396A8] font-medium">Rule Builder</p>
              <p className="font-bold text-sm text-[#3FA37C] mt-1">Admin Control</p>
              <p className="text-[10px] text-[#625765] mt-1">Visual criteria configuration</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-[#3A2D40]">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-[#F8F3EA]">How It Works</h2>
          <p className="text-[#A396A8] text-sm mt-2">6 simple steps to turn your academic profile into campus placement success.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Create Profile', desc: 'Add CGPA, backlogs, branch, 10th/12th percentages, and portfolio links.', icon: GraduationCap },
            { step: '02', title: 'Check Eligibility', desc: 'Deterministic validation against corporate recruiter criteria rules.', icon: CheckCircle2 },
            { step: '03', title: 'Analyze Resume', desc: 'Get ATS score breakdown and truthful actionable improvements.', icon: FileCheck },
            { step: '04', title: 'Find Target Jobs', desc: 'Discover high-match developer & analyst roles suited to your skills.', icon: Briefcase },
            { step: '05', title: 'Close Skill Gaps', desc: 'Prioritize missing technical skills based on corporate market demand.', icon: BarChart3 },
            { step: '06', title: 'Get Placement Ready', desc: 'Follow your 6-month roadmap & practice DSA, Aptitude, and Mock Qs.', icon: Rocket }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-[#211827] border border-[#3A2D40] hover:border-[#C9824B]/60 transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black text-[#C9824B] tracking-widest">{item.step}</span>
                  <div className="p-2.5 rounded-xl bg-[#2B2032] text-[#E09A63]">
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="font-bold text-base text-[#F8F3EA] mb-2">{item.title}</h3>
                <p className="text-xs text-[#A396A8] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Platform Statistics */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-[#3A2D40] bg-[#211827]/60 rounded-3xl my-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#C9824B]/10 text-[#C9824B] flex items-center justify-center">
              <Building2 size={24} />
            </div>
            <p className="text-3xl font-black text-[#F8F3EA]">42+</p>
            <p className="text-xs text-[#A396A8] mt-1">Recruiting Companies</p>
          </div>
          <div>
            <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#3FA37C]/10 text-[#3FA37C] flex items-center justify-center">
              <Users size={24} />
            </div>
            <p className="text-3xl font-black text-[#F8F3EA]">1,248</p>
            <p className="text-xs text-[#A396A8] mt-1">Students Onboarded</p>
          </div>
          <div>
            <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#E09A63]/10 text-[#E09A63] flex items-center justify-center">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-3xl font-black text-[#F8F3EA]">8,942</p>
            <p className="text-xs text-[#A396A8] mt-1">Eligibility Evaluations</p>
          </div>
          <div>
            <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#3FA37C]/10 text-[#3FA37C] flex items-center justify-center">
              <Award size={24} />
            </div>
            <p className="text-3xl font-black text-[#F8F3EA]">76%</p>
            <p className="text-xs text-[#A396A8] mt-1">Avg Resume ATS Score</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#3A2D40] py-10 px-6 text-center text-xs text-[#A396A8]">
        <p>© 2026 Placement & Career Assistant Platform. Built with Midnight Plum & Copper Aesthetics.</p>
      </footer>
    </div>
  );
}
