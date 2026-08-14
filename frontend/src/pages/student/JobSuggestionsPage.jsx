import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { calculateJobMatch } from '../../../../backend/src/services/jobMatcher.js';
import {
  Briefcase,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  MapPin,
  DollarSign,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function JobSuggestionsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const availableJobs = [
    {
      id: 'j1',
      company_name: 'TechNova Solutions',
      role_name: 'Full Stack Developer',
      location: 'Bangalore',
      salary_range: '₹14 - 18 LPA',
      minimum_cgpa: 7.5,
      required_skills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Docker'],
      description: 'Build robust cloud applications and web platforms using modern JavaScript ecosystems.'
    },
    {
      id: 'j2',
      company_name: 'CodeCraft Labs',
      role_name: 'Software Engineer - FinTech',
      location: 'Hyderabad',
      salary_range: '₹22 - 28 LPA',
      minimum_cgpa: 8.0,
      required_skills: ['C++', 'Java', 'Data Structures & Algorithms', 'System Design', 'SQL'],
      description: 'Design ultra low-latency financial exchange modules and algorithmic execution platforms.'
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

  const matchedJobs = availableJobs.map(job => {
    const match = calculateJobMatch(user, job);
    return {
      ...job,
      ...match
    };
  });

  const filteredJobs = matchedJobs.filter(job =>
    job.role_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>AI Job Recommendation Engine</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Recommended Job Roles</h1>
          <p className="text-xs text-[#A396A8]">
            Matched against your CGPA, branch, technical skills, and resume ATS score.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search roles or companies..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-[#F8F3EA] placeholder-[#A396A8] focus:outline-none"
          />
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <motion.div
            key={job.id}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#625765] dark:text-[#A396A8] uppercase">{job.company_name}</span>
                  <h3 className="font-bold text-base text-[#211A24] dark:text-[#F8F3EA] mt-0.5">{job.role_name}</h3>
                </div>

                <div className="text-right">
                  <span className="px-3 py-1 rounded-full bg-[#C9824B]/10 text-[#C9824B] border border-[#C9824B]/30 text-xs font-black">
                    {job.matchPercentage}% MATCH
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-xs text-[#625765] dark:text-[#A396A8]">
                <span className="flex items-center space-x-1">
                  <MapPin size={14} />
                  <span>{job.location}</span>
                </span>
                <span className="flex items-center space-x-1 font-bold text-[#3FA37C]">
                  <DollarSign size={14} />
                  <span>{job.salary_range}</span>
                </span>
              </div>

              <p className="text-xs text-[#625765] dark:text-[#A396A8] leading-relaxed line-clamp-2">
                {job.description}
              </p>

              {/* Skills Chips */}
              <div className="space-y-1.5 pt-2">
                <p className="text-[11px] font-bold text-[#625765] dark:text-[#A396A8] uppercase tracking-wider">Required Tech Stack:</p>
                <div className="flex flex-wrap gap-1.5">
                  {job.required_skills.map((sk, idx) => {
                    const isMatched = job.matchingSkills.includes(sk);
                    return (
                      <span
                        key={idx}
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                          isMatched
                            ? 'bg-[#3FA37C]/10 text-[#3FA37C] border border-[#3FA37C]/30'
                            : 'bg-[#B85C52]/10 text-[#B85C52] border border-[#B85C52]/30'
                        }`}
                      >
                        {isMatched ? '✓' : '✗'} {sk}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#D8CEC1] dark:border-[#3A2D40] flex items-center justify-between">
              <span className={`text-xs font-bold ${job.isEligible ? 'text-[#3FA37C]' : 'text-[#B85C52]'}`}>
                {job.isEligible ? '✅ CGPA Eligible' : '⚠️ Below Cutoff'}
              </span>

              <button
                onClick={() => navigate(`/student/job/${job.id}`)}
                className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-md transition-all"
              >
                <span>View Job Details</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
