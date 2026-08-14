import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { usePlacement } from '../../contexts/PlacementContext';
import { calculateJobMatch } from '../../../../backend/src/services/jobMatcher.js';
import {
  Briefcase,
  MapPin,
  DollarSign,
  CheckCircle2,
  XCircle,
  BarChart3,
  Sparkles,
  ArrowLeft,
  Bookmark,
  Send,
  FileText
} from 'lucide-react';

export default function JobDetailPage() {
  const { jobId } = useParams();
  const { user } = useAuth();
  const { addApplication } = usePlacement();
  const navigate = useNavigate();

  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const availableJobs = [
    {
      id: 'j1',
      company_name: 'TechNova Solutions',
      role_name: 'Full Stack Developer',
      location: 'Bangalore',
      salary_range: '₹14 - 18 LPA',
      minimum_cgpa: 7.5,
      required_skills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Docker'],
      description: 'Build robust cloud applications and web platforms using modern JavaScript ecosystems. You will collaborate with cross-functional engineering teams to deploy microservices and high-scale frontends.'
    },
    {
      id: 'j2',
      company_name: 'CodeCraft Labs',
      role_name: 'Software Engineer - FinTech',
      location: 'Hyderabad',
      salary_range: '₹22 - 28 LPA',
      minimum_cgpa: 8.0,
      required_skills: ['C++', 'Java', 'Data Structures & Algorithms', 'System Design', 'SQL'],
      description: 'Design ultra low-latency financial exchange modules and algorithmic execution platforms. Requires strong core Computer Science foundations in memory optimization and concurrency.'
    },
    {
      id: 'j3',
      company_name: 'DataSphere Systems',
      role_name: 'Data Analyst & Engineer',
      location: 'Pune',
      salary_range: '₹10 - 12 LPA',
      minimum_cgpa: 7.0,
      required_skills: ['Python', 'SQL', 'Pandas', 'Tableau', 'AWS S3', 'Machine Learning'],
      description: 'Construct data analytics pipelines and high-volume business intelligence dashboards.'
    },
    {
      id: 'j4',
      company_name: 'TCS Digital',
      role_name: 'Systems Engineer',
      location: 'Pan India',
      salary_range: '₹7 - 9 LPA',
      minimum_cgpa: 6.0,
      required_skills: ['Java', 'Python', 'SQL', 'HTML/CSS', 'Git'],
      description: 'Core IT systems development, maintenance, and client software optimization.'
    }
  ];

  const job = availableJobs.find(j => j.id === jobId) || availableJobs[0];
  const match = calculateJobMatch(user, job);

  const handleApply = () => {
    addApplication({
      jobId: job.id,
      companyName: job.company_name,
      roleName: job.role_name,
      location: job.location,
      salary: job.salary_range,
      matchScore: match.matchPercentage
    });
    setAppliedSuccess(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate('/student/job-suggestions')}
        className="flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Back to Job Recommendations</span>
      </button>

      {/* Main Job Overview Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-blue-500 uppercase tracking-wider">{job.company_name}</span>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">{job.role_name}</h1>
            <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span className="flex items-center space-x-1">
                <MapPin size={14} />
                <span>{job.location}</span>
              </span>
              <span className="flex items-center space-x-1 font-bold text-emerald-500">
                <DollarSign size={14} />
                <span>{job.salary_range}</span>
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Match Percentage</p>
            <p className="text-3xl font-black text-blue-500">{match.matchPercentage}%</p>
          </div>
        </div>

        {/* Applied Alert Banner */}
        {appliedSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle2 size={18} />
              <span>Application submitted! Tracked in your Applications Kanban Board.</span>
            </div>
            <button
              onClick={() => navigate('/student/applications')}
              className="underline hover:text-emerald-400"
            >
              View Board →
            </button>
          </div>
        )}

        {/* Description */}
        <div className="space-y-2">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Job Description & Responsibilities</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* Skill Gap Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-3">
            <h4 className="font-bold text-xs text-emerald-500 uppercase tracking-wider flex items-center space-x-1.5">
              <CheckCircle2 size={16} />
              <span>Matching Skills ({match.matchingSkills.length})</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {match.matchingSkills.map((sk, i) => (
                <span key={i} className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold">
                  ✓ {sk}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-xs text-rose-400 uppercase tracking-wider flex items-center space-x-1.5">
              <XCircle size={16} />
              <span>Missing Skills ({match.missingSkills.length})</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {match.missingSkills.map((item, i) => (
                <span key={i} className="px-3 py-1 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold">
                  ! {item.skill} ({item.priority} Priority)
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons (Requirement #15) */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
          <button
            onClick={handleApply}
            disabled={appliedSuccess}
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
          >
            <Send size={16} />
            <span>{appliedSuccess ? 'Application Submitted' : 'Apply Now'}</span>
          </button>

          <button
            onClick={() => navigate('/student/skill-gap')}
            className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <BarChart3 size={16} />
            <span>View Detailed Skill Gap</span>
          </button>

          <button
            onClick={() => navigate('/student/resume-analyzer')}
            className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-indigo-500 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <FileText size={16} />
            <span>Tailor Resume for This Job</span>
          </button>
        </div>
      </div>
    </div>
  );
}
