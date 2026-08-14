import React, { useState } from 'react';
import { Target, Code, Brain, Cpu, MessageSquare, CheckCircle2, ChevronRight, Play } from 'lucide-react';

export default function PlacementPrepPage() {
  const [activeCategory, setActiveCategory] = useState('dsa');

  const prepData = {
    dsa: [
      { topic: 'Arrays & Two Pointers', total: 25, solved: 18, difficulty: 'Medium' },
      { topic: 'Strings & Pattern Matching', total: 20, solved: 15, difficulty: 'Easy' },
      { topic: 'Trees & Binary Search Trees', total: 30, solved: 22, difficulty: 'Hard' },
      { topic: 'Graphs & BFS/DFS Traversal', total: 25, solved: 14, difficulty: 'Hard' },
      { topic: 'Dynamic Programming (Knapsack & LIS)', total: 35, solved: 20, difficulty: 'Hard' }
    ],
    aptitude: [
      { topic: 'Quantitative Aptitude (Probability & Work)', total: 40, solved: 32, difficulty: 'Medium' },
      { topic: 'Logical Reasoning (Syllogism & Coding-Decoding)', total: 35, solved: 30, difficulty: 'Easy' },
      { topic: 'Verbal Ability & Grammar', total: 30, solved: 25, difficulty: 'Easy' }
    ],
    technical: [
      { topic: 'Database Management Systems (DBMS & SQL)', total: 25, solved: 20, difficulty: 'Medium' },
      { topic: 'Operating Systems (Processes & Threads)', total: 20, solved: 16, difficulty: 'Medium' },
      { topic: 'Computer Networks (TCP/IP & OSI Layers)', total: 20, solved: 15, difficulty: 'Medium' },
      { topic: 'Object-Oriented Programming (OOP Principles)', total: 15, solved: 14, difficulty: 'Easy' }
    ],
    interview: [
      { topic: 'Behavioral HR Questions ("Tell me about yourself")', total: 10, solved: 8, difficulty: 'HR Prep' },
      { topic: 'Project Deep-Dive Architecture Questions', total: 12, solved: 10, difficulty: 'Tech Round' },
      { topic: 'System Design Fundamentals (Caching & LB)', total: 15, solved: 7, difficulty: 'High Level' }
    ]
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-blue-500/30 shadow-xl text-white">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[11px] font-bold uppercase tracking-wider">
            <Target size={13} />
            <span>Campus Prep Hub</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Placement Preparation & Practice</h1>
          <p className="text-xs text-slate-400">
            Master DSA coding patterns, core CS fundamentals, aptitude, and HR interview questions.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3">
        {[
          { id: 'dsa', label: 'Data Structures & Algo', icon: Code },
          { id: 'aptitude', label: 'Aptitude & Reasoning', icon: Brain },
          { id: 'technical', label: 'Core Technical (CS)', icon: Cpu },
          { id: 'interview', label: 'HR & Tech Interview', icon: MessageSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeCategory === tab.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-blue-500'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Modules List */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
          Practice Modules & Problem Sets
        </h3>

        <div className="space-y-3">
          {prepData[activeCategory]?.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.topic}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {item.difficulty}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Solved <strong className="text-emerald-500">{item.solved}</strong> of {item.total} practice questions
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(item.solved / item.total) * 100}%` }}></div>
                </div>
                <button className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition-colors">
                  <Play size={12} />
                  <span>Start Practice</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
