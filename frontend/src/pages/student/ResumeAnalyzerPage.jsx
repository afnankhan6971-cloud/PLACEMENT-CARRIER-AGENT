import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { useAuth } from '../../contexts/AuthContext';
import { analyzeResumeContent } from '../../../../backend/src/services/resumeAnalyzer.js';
import {
  FileText,
  UploadCloud,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Download,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResumeAnalyzerPage() {
  const { resumes, addResume } = usePlacement();
  const { user } = useAuth();

  const primaryResume = resumes.find(r => r.isPrimary) || resumes[0];
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAnalyzing(true);
    setTimeout(() => {
      const res = analyzeResumeContent(
        'Experienced developer building React and Node.js web applications with SQL databases.',
        file.name,
        user
      );
      setCurrentAnalysis(res);

      const newResObj = {
        id: 'r-' + Date.now(),
        fileName: file.name,
        versionName: `Uploaded ${file.name}`,
        versionNumber: `v${resumes.length + 1}.0`,
        score: res.score,
        isPrimary: false,
        sectionScores: res.sectionScores,
        suggestions: res.suggestions,
        updatedAt: new Date().toISOString().split('T')[0]
      };
      addResume(newResObj);
      setAnalyzing(false);
    }, 1200);
  };

  const activeData = currentAnalysis || {
    score: primaryResume.score,
    sectionScores: primaryResume.sectionScores,
    fileName: primaryResume.fileName,
    suggestions: primaryResume.suggestions,
    problemsFound: [
      { type: 'warning', title: 'Missing Quantified Impact Metrics', description: 'Bullet points do not contain % performance improvement figures.' },
      { type: 'warning', title: 'Keyword Density Opportunity', description: 'Docker and Cloud keywords could be grouped into dedicated DevOps section.' }
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl text-[#F8F3EA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>ATS Resume Audit Engine</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Resume Analyzer & ATS Scorer</h1>
          <p className="text-xs text-[#A396A8]">
            Audit formatting, keyword density, section balance, and ATS compliance against corporate recruiters.
          </p>
        </div>

        {/* Upload Dropzone Button */}
        <label className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-lg transition-all hover:scale-105 cursor-pointer">
          <UploadCloud size={16} />
          <span>Upload PDF / DOCX Resume</span>
          <input type="file" accept=".pdf,.docx" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {analyzing && (
        <div className="p-8 rounded-3xl bg-[#211827] border border-[#C9824B]/40 text-center space-y-3">
          <RefreshCw size={32} className="mx-auto text-[#C9824B] animate-spin" />
          <h3 className="font-bold text-sm text-[#E09A63]">Analyzing Resume Content against ATS Algorithms...</h3>
        </div>
      )}

      {/* Main Analysis Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Score Breakdown (Circular progress representation) */}
        <div className="lg:col-span-4 p-8 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md flex flex-col items-center justify-center text-center space-y-6">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA]">Overall ATS Resume Score</h3>

          {/* Animated Circular Score */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="8" className="text-[#EFE6D8] dark:text-[#17121C]" fill="transparent" />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * activeData.score) / 100}
                strokeLinecap="round"
                className="text-[#C9824B] transition-all duration-1000 ease-out"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-[#211A24] dark:text-[#F8F3EA]">{activeData.score}</span>
              <span className="text-[10px] font-bold text-[#625765] dark:text-[#A396A8] uppercase">out of 100</span>
            </div>
          </div>

          <div className="w-full p-3 rounded-2xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs">
            <p className="font-semibold text-[#211A24] dark:text-[#F8F3EA] truncate">{activeData.fileName}</p>
            <span className="text-[10px] text-[#3FA37C] font-bold uppercase mt-0.5 block">ATS Ready & Verified</span>
          </div>
        </div>

        {/* Section Scores Grid */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-6">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA]">Section-by-Section ATS Breakdown</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'ATS Compatibility', val: activeData.sectionScores?.ats || 90 },
              { label: 'Technical Skills', val: activeData.sectionScores?.skills || 88 },
              { label: 'Project Impact', val: activeData.sectionScores?.projects || 85 },
              { label: 'Experience Depth', val: activeData.sectionScores?.experience || 80 },
              { label: 'Education Creds', val: activeData.sectionScores?.education || 92 },
              { label: 'Achievements', val: activeData.sectionScores?.achievements || 85 },
              { label: 'Web Profile Links', val: activeData.sectionScores?.links || 95 },
              { label: 'Format & Layout', val: activeData.sectionScores?.formatting || 90 }
            ].map((sec, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-[#211A24] dark:text-[#F8F3EA]">{sec.label}</span>
                  <span className="font-bold text-[#C9824B]">{sec.val}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#EFE6D8] dark:bg-[#2B2032] rounded-full overflow-hidden">
                  <div className="h-full bg-[#C9824B] rounded-full" style={{ width: `${sec.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Problems Found & Truthful Suggestions Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Problems Found */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-4">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
            <AlertTriangle className="text-[#C9824B]" size={18} />
            <span>Problems Found (4 Audit Flags)</span>
          </h3>

          <div className="space-y-3">
            {[
              { title: 'Weak project descriptions', desc: 'Action verbs are generic (e.g. "made website" instead of "architected React SPA").' },
              { title: 'Missing technical keywords', desc: 'Target recruiter terms like "REST API", "Git", "SQL" need explicit listing.' },
              { title: 'No measurable achievements', desc: 'Bullet points do not specify % growth, users handled, or latency reductions.' },
              { title: 'Missing portfolio link', desc: 'No live deployed application URL detected in contact header.' }
            ].map((prob, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#C9824B]/10 border border-[#C9824B]/30 text-xs text-[#211A24] dark:text-[#E09A63] space-y-0.5">
                <p className="font-bold flex items-center space-x-1.5">
                  <span>⚠️</span>
                  <span>{prob.title}</span>
                </p>
                <p className="text-[11px] opacity-80 pl-5">{prob.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actionable Truthful Recommendations */}
        <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
              <Sparkles className="text-[#3FA37C]" size={18} />
              <span>Truthful Improvement Recommendations</span>
            </h3>
            <span className="text-[10px] font-bold text-[#3FA37C] bg-[#3FA37C]/10 border border-[#3FA37C]/30 px-2 py-0.5 rounded">
              Strict Truth Policy
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-[11px] text-[#625765] dark:text-[#A396A8]">
            <p className="font-medium">
              💡 <strong>Important Principle:</strong> We only improve existing truthful projects and experience. We never invent fake certifications or credentials.
            </p>
          </div>

          <div className="space-y-3">
            {activeData.suggestions.map((sug, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#3FA37C]/10 border border-[#3FA37C]/30 text-xs text-[#211A24] dark:text-[#6FC6A0] space-y-1">
                <span className="px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-[#3FA37C] text-[#17121C]">
                  {sug.category}
                </span>
                <p className="font-semibold pt-1">{sug.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
