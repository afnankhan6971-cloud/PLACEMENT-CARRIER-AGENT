import React, { useState } from 'react';
import { usePlacement } from '../../contexts/PlacementContext';
import { SlidersHorizontal, CheckCircle2, Save, Sparkles, Building2 } from 'lucide-react';

export default function AdminEligibilityRulesPage() {
  const { companies, updateCompanyRule } = usePlacement();
  const [selectedCompId, setSelectedCompId] = useState(companies[0]?.id || 'c1');

  const selectedCompany = companies.find(c => c.id === selectedCompId) || companies[0];

  const [ruleForm, setRuleForm] = useState({
    min_cgpa: selectedCompany.rule.min_cgpa,
    max_backlogs: selectedCompany.rule.max_backlogs,
    min_10th: selectedCompany.rule.min_10th,
    min_12th: selectedCompany.rule.min_12th,
    eligible_branches: Array.isArray(selectedCompany.rule.eligible_branches) ? selectedCompany.rule.eligible_branches : ['Computer Science & Engineering', 'Information Technology'],
    graduation_years: Array.isArray(selectedCompany.rule.graduation_years) ? selectedCompany.rule.graduation_years : [2026]
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSelectCompany = (id) => {
    setSelectedCompId(id);
    const comp = companies.find(c => c.id === id);
    if (comp) {
      setRuleForm({
        min_cgpa: comp.rule.min_cgpa,
        max_backlogs: comp.rule.max_backlogs,
        min_10th: comp.rule.min_10th,
        min_12th: comp.rule.min_12th,
        eligible_branches: Array.isArray(comp.rule.eligible_branches) ? comp.rule.eligible_branches : ['Computer Science & Engineering'],
        graduation_years: Array.isArray(comp.rule.graduation_years) ? comp.rule.graduation_years : [2026]
      });
    }
  };

  const handleSaveRules = (e) => {
    e.preventDefault();
    updateCompanyRule(selectedCompId, ruleForm);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#17121C] border border-[#3A2D40] shadow-xl text-[#F8F3EA] space-y-1">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C9824B]/20 text-[#E09A63] text-[11px] font-bold uppercase tracking-wider">
          <SlidersHorizontal size={13} />
          <span>Visual Rule Engine</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight">Recruiter Eligibility Rule Builder</h1>
        <p className="text-xs text-[#A396A8]">
          Visually assemble boolean logical rules (CGPA AND Backlogs AND Branch IN) without writing raw SQL.
        </p>
      </div>

      {/* Selector */}
      <div className="p-6 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-md space-y-4">
        <label className="block text-xs font-semibold text-[#EFE6D8]">Select Recruiter Drive to Edit Rules</label>
        <select
          value={selectedCompId}
          onChange={(e) => handleSelectCompany(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#17121C] border border-[#3A2D40] text-sm font-bold text-[#C9824B] focus:outline-none"
        >
          {companies.map(c => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.industry})
            </option>
          ))}
        </select>
      </div>

      {/* Visual Rule Builder Display */}
      <form onSubmit={handleSaveRules} className="p-8 rounded-3xl bg-[#211827] border border-[#3A2D40] shadow-xl space-y-6">
        {savedSuccess && (
          <div className="p-4 rounded-xl bg-[#3FA37C]/10 border border-[#3FA37C]/30 text-[#3FA37C] text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 size={18} />
            <span>Eligibility criteria rules updated and synchronized across student portal!</span>
          </div>
        )}

        <div className="p-4 rounded-2xl bg-[#17121C] border border-[#3A2D40] space-y-2 font-mono text-xs text-[#F8F3EA]">
          <p className="font-bold text-[#C9824B]">// Visual Rule Expression Preview:</p>
          <p className="pl-4">
            <span className="text-[#3FA37C]">CGPA</span> &gt;= <span className="text-white font-bold">{ruleForm.min_cgpa}</span>
            <span className="text-[#C9824B] font-bold"> AND </span>
            <span className="text-[#3FA37C]">Backlogs</span> &lt;= <span className="text-white font-bold">{ruleForm.max_backlogs}</span>
            <span className="text-[#C9824B] font-bold"> AND </span>
            <span className="text-[#3FA37C]">10th Marks</span> &gt;= <span className="text-white font-bold">{ruleForm.min_10th}%</span>
            <span className="text-[#C9824B] font-bold"> AND </span>
            <span className="text-[#3FA37C]">12th Marks</span> &gt;= <span className="text-white font-bold">{ruleForm.min_12th}%</span>
          </p>
        </div>

        {/* Form Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#EFE6D8] mb-1">Minimum CGPA Cutoff</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={ruleForm.min_cgpa}
              onChange={(e) => setRuleForm({ ...ruleForm, min_cgpa: Number(e.target.value) })}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-[#3FA37C] font-bold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#EFE6D8] mb-1">Maximum Allowed Active Backlogs</label>
            <input
              type="number"
              min="0"
              value={ruleForm.max_backlogs}
              onChange={(e) => setRuleForm({ ...ruleForm, max_backlogs: Number(e.target.value) })}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-[#B85C52] font-bold focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#EFE6D8] mb-1">Minimum 10th Percentage</label>
            <input
              type="number"
              step="0.1"
              value={ruleForm.min_10th}
              onChange={(e) => setRuleForm({ ...ruleForm, min_10th: Number(e.target.value) })}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-white font-bold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#EFE6D8] mb-1">Minimum 12th / Diploma Percentage</label>
            <input
              type="number"
              step="0.1"
              value={ruleForm.min_12th}
              onChange={(e) => setRuleForm({ ...ruleForm, min_12th: Number(e.target.value) })}
              required
              className="w-full px-3 py-2.5 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-white font-bold focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] font-bold text-xs shadow-lg transition-all flex items-center space-x-2"
        >
          <Save size={16} />
          <span>Save Eligibility Rules to Database</span>
        </button>
      </form>
    </div>
  );
}
