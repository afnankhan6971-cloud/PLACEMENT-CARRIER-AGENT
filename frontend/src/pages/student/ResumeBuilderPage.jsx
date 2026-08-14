import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import {
  FileText,
  Plus,
  Trash2,
  CheckCircle2,
  Star,
  Download,
  Copy,
  Sparkles,
  Edit2,
  ArrowRight
} from 'lucide-react';

export default function ResumeBuilderPage() {
  const { resumes, setPrimaryResume, deleteResume, addResume } = usePlacement();
  const [editingId, setEditingId] = useState(null);
  const [renameInput, setRenameInput] = useState('');
  const [compareModal, setCompareModal] = useState(false);

  const handleSetPrimary = (id) => {
    setPrimaryResume(id);
  };

  const handleDelete = (id) => {
    deleteResume(id);
  };

  const handleCreateNewVersion = () => {
    const newVer = {
      id: 'r-' + Date.now(),
      fileName: 'Aarav_Sharma_Frontend_Specialist.pdf',
      versionName: `Frontend Specialist Resume (v${resumes.length + 1}.0)`,
      versionNumber: `v${resumes.length + 1}.0`,
      score: 91,
      isPrimary: false,
      sectionScores: { ats: 92, skills: 90, projects: 88, experience: 85, education: 92, achievements: 88, links: 95, formatting: 92 },
      suggestions: [{ category: 'Skills', action: 'Tailor React 18 & Next.js keywords for frontend drives.' }],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    addResume(newVer);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-purple-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>Resume Version Manager</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Resume Builder & Multi-Version Hub</h1>
          <p className="text-xs text-slate-400">
            Maintain role-tailored versions for Software Developer, Data Analyst, and Full Stack positions.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setCompareModal(!compareModal)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
          >
            {compareModal ? 'Hide Comparison' : 'Compare Versions'}
          </button>
          <button
            onClick={handleCreateNewVersion}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all hover:scale-105"
          >
            <Plus size={16} />
            <span>Create Target Resume Version</span>
          </button>
        </div>
      </div>

      {/* Comparison View Modal / Section */}
      {compareModal && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-purple-500/30 shadow-md space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
            <Copy className="text-purple-500" size={18} />
            <span>Side-by-Side Version Score Comparison</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {resumes.map((r) => (
              <div key={r.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{r.versionNumber}</span>
                  <span className="text-lg font-black text-purple-500">{r.score}/100</span>
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.versionName}</p>
                <div className="text-[11px] text-slate-500 space-y-1 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <p>ATS Score: <strong className="text-blue-500">{r.sectionScores?.ats}%</strong></p>
                  <p>Skills Match: <strong className="text-indigo-500">{r.sectionScores?.skills}%</strong></p>
                  <p>Project Score: <strong className="text-emerald-500">{r.sectionScores?.projects}%</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Versions List */}
      <div className="space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Active Resume Repositories</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className={`p-6 rounded-3xl bg-white dark:bg-slate-900 border transition-all shadow-md flex flex-col justify-between space-y-4 ${
                resume.isPrimary
                  ? 'border-blue-500/60 ring-2 ring-blue-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="text-blue-500" size={20} />
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 uppercase">
                      {resume.versionNumber}
                    </span>
                  </div>

                  {resume.isPrimary ? (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center space-x-1">
                      <Star size={12} className="fill-emerald-500" />
                      <span>Primary Active</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetPrimary(resume.id)}
                      className="text-[11px] font-semibold text-slate-400 hover:text-blue-500 transition-colors"
                    >
                      Make Primary
                    </button>
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{resume.versionName}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{resume.fileName}</p>
                </div>

                {/* Score bar */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">ATS Rating</span>
                  <span className="text-base font-black text-blue-500">{resume.score}/100</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => alert(`Downloading ${resume.fileName}`)}
                  className="flex items-center space-x-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 transition-colors"
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDelete(resume.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    title="Delete Version"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
