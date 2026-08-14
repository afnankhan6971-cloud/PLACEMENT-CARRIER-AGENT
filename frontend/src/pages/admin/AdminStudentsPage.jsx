import React, { useState } from 'react';
import { Users, Search, Filter, GraduationCap, Award, Eye, FileText } from 'lucide-react';

export default function AdminStudentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('ALL');

  const demoStudentsList = [
    { id: 's1', name: 'Aarav Sharma', branch: 'Computer Science & Engineering', cgpa: 8.2, backlogs: 0, gradYear: 2026, resumeScore: 88, appsCount: 4, email: 'student@example.com' },
    { id: 's2', name: 'Ananya Roy', branch: 'Computer Science & Engineering', cgpa: 8.5, backlogs: 0, gradYear: 2026, resumeScore: 92, appsCount: 6, email: 'ananya@example.com' },
    { id: 's3', name: 'Rohan Verma', branch: 'Information Technology', cgpa: 7.4, backlogs: 1, gradYear: 2026, resumeScore: 75, appsCount: 2, email: 'rohan@example.com' },
    { id: 's4', name: 'Priya Nair', branch: 'Electronics & Communication', cgpa: 6.8, backlogs: 0, gradYear: 2026, resumeScore: 81, appsCount: 3, email: 'priya@example.com' },
    { id: 's5', name: 'Vikram Singh', branch: 'Electrical & Electronics', cgpa: 7.9, backlogs: 0, gradYear: 2027, resumeScore: 78, appsCount: 1, email: 'vikram@example.com' }
  ];

  const filteredStudents = demoStudentsList.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBranch = selectedBranch === 'ALL' || s.branch === selectedBranch;
    return matchesSearch && matchesBranch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight">Registered Student Roster</h1>
          <p className="text-xs text-slate-400">
            Search, filter academic records, inspect resume audit scores, and track applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-emerald-400 focus:outline-none"
          >
            <option value="ALL">All Engineering Branches</option>
            <option value="Computer Science & Engineering">CSE</option>
            <option value="Information Technology">IT</option>
            <option value="Electronics & Communication">ECE</option>
          </select>

          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Roster Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <th className="p-4">Student Name</th>
                <th className="p-4">Engineering Branch</th>
                <th className="p-4">CGPA</th>
                <th className="p-4">Backlogs</th>
                <th className="p-4">Batch</th>
                <th className="p-4">Resume ATS</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs text-slate-300">
              {filteredStudents.map((std) => (
                <tr key={std.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-white">
                    <div>
                      <span>{std.name}</span>
                      <span className="block text-[10px] text-slate-500 font-normal">{std.email}</span>
                    </div>
                  </td>

                  <td className="p-4 font-medium text-slate-300">{std.branch}</td>

                  <td className="p-4 font-bold text-emerald-400">{std.cgpa}</td>

                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      std.backlogs === 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {std.backlogs} Active
                    </span>
                  </td>

                  <td className="p-4 font-semibold text-slate-400">{std.gradYear}</td>

                  <td className="p-4 font-bold text-blue-400">{std.resumeScore}/100</td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => alert(`Inspecting student profile for ${std.name}`)}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-[11px] transition-colors"
                    >
                      Inspect Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
