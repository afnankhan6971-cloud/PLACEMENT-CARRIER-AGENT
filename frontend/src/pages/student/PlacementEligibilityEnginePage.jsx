import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { usePlacement } from '../../contexts/PlacementContext';
import { evaluateStudentEligibility } from '../../../../backend/src/services/eligibilityEngine.js';
import {
  GraduationCap,
  Building2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Search,
  Filter,
  Layers,
  ArrowRight,
  Info,
  ChevronDown,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

export default function PlacementEligibilityEnginePage() {
  const { user } = useAuth();
  const { companies } = usePlacement();

  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0]?.id || 'c1');
  const [studentInput, setStudentInput] = useState({
    name: user?.name || 'Aarav Sharma',
    branch: user?.branch || 'Computer Science & Engineering',
    cgpa: user?.cgpa || 8.2,
    backlogs: user?.backlogs || 0,
    percentage_10: user?.percentage_10 || 88.5,
    percentage_12: user?.percentage_12 || 86.0,
    graduation_year: user?.graduation_year || 2026
  });

  const [evaluationResult, setEvaluationResult] = useState(null);
  const [allComparisonResults, setAllComparisonResults] = useState(null);
  const [filterType, setFilterType] = useState('ALL'); // ALL, ELIGIBLE, NOT_ELIGIBLE
  const [searchQuery, setSearchQuery] = useState('');

  // Handle single company eligibility evaluation
  const handleCheckSingle = (e) => {
    e.preventDefault();
    const targetComp = companies.find(c => c.id === selectedCompanyId) || companies[0];
    const res = evaluateStudentEligibility(studentInput, targetComp.rule, targetComp.name);
    setEvaluationResult(res);

    if (res.eligible) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  // Handle batch evaluation for ALL companies comparison matrix
  const handleCheckAllCompanies = () => {
    const batch = companies.map(comp => {
      const evalRes = evaluateStudentEligibility(studentInput, comp.rule, comp.name);
      return {
        companyId: comp.id,
        companyName: comp.name,
        industry: comp.industry,
        tier: comp.tier,
        location: comp.location,
        rule: comp.rule,
        ...evalRes
      };
    });
    setAllComparisonResults(batch);
  };

  // Filter comparison results
  const filteredComparison = (allComparisonResults || []).filter(item => {
    const matchesSearch = item.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.industry.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterType === 'ELIGIBLE') return item.eligible;
    if (filterType === 'NOT_ELIGIBLE') return !item.eligible;
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl text-[#F8F3EA]">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>Core Hackathon Engine</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Placement Eligibility Engine</h1>
          <p className="text-xs text-[#A396A8]">
            Deterministic rule calculation verifying CGPA, backlogs, branch, 10th %, 12th %, and graduation batch.
          </p>
        </div>

        <button
          onClick={handleCheckAllCompanies}
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#3FA37C] hover:bg-[#6FC6A0] text-[#17121C] font-bold text-xs shadow-lg transition-all hover:scale-105"
        >
          <Layers size={16} />
          <span>Check All Companies Matrix</span>
        </button>
      </div>

      {/* Main Input Form & Single Result Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-5">
          <h3 className="font-bold text-sm text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
            <GraduationCap className="text-[#C9824B]" size={18} />
            <span>Student Academic Parameters</span>
          </h3>

          <form onSubmit={handleCheckSingle} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Target Recruiting Company</label>
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#C9824B] focus:outline-none"
              >
                {companies.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.tier}) — Min CGPA: {c.rule.min_cgpa}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Engineering Branch</label>
                <select
                  value={studentInput.branch}
                  onChange={(e) => setStudentInput({ ...studentInput, branch: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                >
                  <option>Computer Science & Engineering</option>
                  <option>Information Technology</option>
                  <option>Electronics & Communication</option>
                  <option>Electrical & Electronics</option>
                  <option>Mechanical Engineering</option>
                  <option>Civil Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Graduation Batch</label>
                <select
                  value={studentInput.graduation_year}
                  onChange={(e) => setStudentInput({ ...studentInput, graduation_year: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs text-[#211A24] dark:text-[#F8F3EA] focus:outline-none"
                >
                  <option value={2026}>2026 Batch</option>
                  <option value={2027}>2027 Batch</option>
                  <option value={2028}>2028 Batch</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={studentInput.cgpa}
                  onChange={(e) => setStudentInput({ ...studentInput, cgpa: Number(e.target.value) })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#C9824B]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">Backlogs</label>
                <input
                  type="number"
                  min="0"
                  value={studentInput.backlogs}
                  onChange={(e) => setStudentInput({ ...studentInput, backlogs: Number(e.target.value) })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#B85C52]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">10th %</label>
                <input
                  type="number"
                  step="0.1"
                  value={studentInput.percentage_10}
                  onChange={(e) => setStudentInput({ ...studentInput, percentage_10: Number(e.target.value) })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#211A24] dark:text-[#EFE6D8] mb-1">12th %</label>
                <input
                  type="number"
                  step="0.1"
                  value={studentInput.percentage_12}
                  onChange={(e) => setStudentInput({ ...studentInput, percentage_12: Number(e.target.value) })}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#17121C] border border-[#D8CEC1] dark:border-[#3A2D40] text-xs font-bold text-[#211A24] dark:text-[#F8F3EA]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-lg shadow-[#C9824B]/20 transition-all flex items-center justify-center space-x-2"
            >
              <span>Evaluate Eligibility for Selected Company</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Outcome Display Column */}
        <div className="lg:col-span-6 space-y-4">
          {evaluationResult ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-6 rounded-3xl border shadow-xl ${
                evaluationResult.eligible
                  ? 'bg-[#3FA37C]/10 border-[#3FA37C]/40 text-[#F8F3EA]'
                  : 'bg-[#B85C52]/10 border-[#B85C52]/40 text-[#F8F3EA]'
              }`}
            >
              {/* Badge Header */}
              <div className="flex items-center justify-between border-b border-[#3A2D40] pb-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-[#17121C] text-2xl font-bold shadow-lg ${
                    evaluationResult.eligible ? 'bg-[#3FA37C]' : 'bg-[#B85C52] text-white'
                  }`}>
                    {evaluationResult.eligible ? '✓' : '×'}
                  </div>
                  <div>
                    <h2 className={`text-xl font-black tracking-wide ${
                      evaluationResult.eligible ? 'text-[#3FA37C]' : 'text-[#B85C52]'
                    }`}>
                      {evaluationResult.eligible ? 'ELIGIBLE FOR PLACEMENT' : 'NOT ELIGIBLE'}
                    </h2>
                    <p className="text-xs text-[#EFE6D8]/80 font-semibold">{evaluationResult.companyName}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-[#A396A8]">Match Score</p>
                  <p className="text-2xl font-black text-[#C9824B]">{evaluationResult.matchScore}%</p>
                </div>
              </div>

              {/* Explicit Summary & Reasons */}
              <div className="p-3.5 rounded-xl bg-[#211827] border border-[#3A2D40] text-xs text-[#F8F3EA] mb-4">
                <p className="font-semibold leading-relaxed">{evaluationResult.summary}</p>
                {evaluationResult.reasons.length > 0 && (
                  <div className="mt-2 space-y-1 pt-2 border-t border-[#3A2D40] text-[#B85C52] font-medium">
                    <p className="font-bold text-[11px] text-[#B85C52] uppercase tracking-wider">Exact Disqualification Reasons:</p>
                    {evaluationResult.reasons.map((r, i) => (
                      <p key={i} className="flex items-center space-x-1.5 text-xs">
                        <XCircle size={14} className="flex-shrink-0" />
                        <span>{r}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Passed Criteria Breakdown */}
              <div className="space-y-2 mb-4">
                <h4 className="font-bold text-xs text-[#3FA37C] uppercase tracking-wider flex items-center space-x-1.5">
                  <CheckCircle2 size={14} />
                  <span>Criteria Passed ({evaluationResult.passedCriteria.length})</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {evaluationResult.passedCriteria.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#3FA37C]/10 border border-[#3FA37C]/30 text-xs text-[#3FA37C] flex items-center justify-between font-semibold">
                      <span>{item.label}</span>
                      <span className="font-bold text-[#F8F3EA]">{item.studentValue}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Failed Criteria Breakdown */}
              {evaluationResult.failedCriteria.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-xs text-[#B85C52] uppercase tracking-wider flex items-center space-x-1.5">
                    <XCircle size={14} />
                    <span>Criteria Failed ({evaluationResult.failedCriteria.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {evaluationResult.failedCriteria.map((item, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-[#B85C52]/10 border border-[#B85C52]/30 text-xs text-[#B85C52] flex items-center justify-between font-semibold">
                        <span>{item.label}</span>
                        <span className="font-bold text-[#F8F3EA]">{item.studentValue} / req: {item.requiredValue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] p-8 rounded-3xl bg-[#211827]/40 border border-[#3A2D40] flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#C9824B]/10 text-[#C9824B] flex items-center justify-center">
                <GraduationCap size={32} />
              </div>
              <h3 className="font-bold text-base text-[#F8F3EA]">Ready for Eligibility Evaluation</h3>
              <p className="text-xs text-[#A396A8] max-w-sm">
                Select your target company and click "Evaluate Eligibility" to view instant criteria breakdown.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ALL COMPANIES COMPARISON MATRIX TABLE (Requirement #10) */}
      <div className="p-6 rounded-3xl bg-[#F7F1E7] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] shadow-md space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-base text-[#211A24] dark:text-[#F8F3EA] flex items-center space-x-2">
              <Building2 className="text-[#3FA37C]" size={20} />
              <span>Company Eligibility Comparison Matrix</span>
            </h3>
            <p className="text-xs text-[#625765] dark:text-[#A396A8] mt-0.5">
              Click "Check All Companies" to validate your profile against all active recruiters simultaneously.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Tabs */}
            <div className="flex rounded-xl bg-[#EFE6D8] dark:bg-[#17121C] p-1">
              {['ALL', 'ELIGIBLE', 'NOT_ELIGIBLE'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filterType === f
                      ? 'bg-[#C9824B] text-[#17121C] shadow-sm'
                      : 'text-[#625765] dark:text-[#A396A8] hover:text-[#211A24] dark:hover:text-[#F8F3EA]'
                  }`}
                >
                  {f.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A396A8]" size={14} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter company..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-[#17121C] text-xs text-[#211A24] dark:text-[#F8F3EA] border border-[#D8CEC1] dark:border-[#3A2D40] focus:outline-none"
              />
            </div>

            {!allComparisonResults && (
              <button
                onClick={handleCheckAllCompanies}
                className="px-4 py-2 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] text-xs font-bold shadow-md transition-all"
              >
                Check All Companies
              </button>
            )}
          </div>
        </div>

        {/* Matrix Table */}
        {allComparisonResults ? (
          <div className="overflow-x-auto rounded-2xl border border-[#D8CEC1] dark:border-[#3A2D40]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EFE6D8] dark:bg-[#17121C] text-[11px] font-bold text-[#625765] dark:text-[#A396A8] uppercase tracking-wider">
                  <th className="p-4">Company Name</th>
                  <th className="p-4">Eligibility Status</th>
                  <th className="p-4">Match Score</th>
                  <th className="p-4">Cutoff CGPA</th>
                  <th className="p-4">Allowed Backlogs</th>
                  <th className="p-4">Passed / Total</th>
                  <th className="p-4 text-right">Detailed Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8CEC1] dark:divide-[#3A2D40] text-xs">
                {filteredComparison.map((comp) => (
                  <tr key={comp.companyId} className="hover:bg-[#EFE6D8]/50 dark:hover:bg-[#2B2032]/40 transition-colors">
                    <td className="p-4 font-bold text-[#211A24] dark:text-[#F8F3EA]">
                      <div>
                        <span>{comp.companyName}</span>
                        <span className="block text-[10px] text-[#625765] dark:text-[#A396A8] font-normal">{comp.industry} • {comp.tier}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full font-bold text-xs ${
                        comp.eligible
                          ? 'bg-[#3FA37C]/10 text-[#3FA37C] border border-[#3FA37C]/30'
                          : 'bg-[#B85C52]/10 text-[#B85C52] border border-[#B85C52]/30'
                      }`}>
                        <span>{comp.eligible ? '✓ Eligible' : '× Not Eligible'}</span>
                      </span>
                    </td>

                    <td className="p-4 font-black text-[#C9824B]">
                      {comp.matchScore}%
                    </td>

                    <td className="p-4 font-semibold text-[#211A24] dark:text-[#F8F3EA]">
                      {comp.rule.min_cgpa}
                    </td>

                    <td className="p-4 font-semibold text-[#211A24] dark:text-[#F8F3EA]">
                      {comp.rule.max_backlogs} Max
                    </td>

                    <td className="p-4 font-semibold text-[#211A24] dark:text-[#F8F3EA]">
                      {comp.passedCriteria.length} / {comp.passedCriteria.length + comp.failedCriteria.length}
                    </td>

                    <td className="p-4 text-right">
                      {comp.eligible ? (
                        <span className="text-[#3FA37C] font-medium">All criteria satisfied</span>
                      ) : (
                        <span className="text-[#B85C52] font-medium">{comp.reasons[0]}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center space-y-3 bg-white dark:bg-[#17121C] rounded-2xl border border-dashed border-[#D8CEC1] dark:border-[#3A2D40]">
            <Building2 className="mx-auto text-[#A396A8]" size={32} />
            <p className="text-xs text-[#625765] dark:text-[#A396A8]">
              Click the <strong className="text-[#C9824B]">"Check All Companies"</strong> button above to run instantaneous comparison across all corporate placement drives.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
