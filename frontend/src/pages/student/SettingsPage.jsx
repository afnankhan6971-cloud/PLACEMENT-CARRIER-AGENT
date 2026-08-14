import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { Settings, Sun, Moon, Shield, Bell, Key } from 'lucide-react';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Portal Settings & Preferences</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Customize your workspace theme, notifications, and security options.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
        {/* Theme Settings */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Interface Theme Mode</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Toggle between Light and Dark mode options.</p>
          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-amber-400" />}
            <span>Active: {theme === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>

        {/* Email Alerts */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Campus Hiring Drive Email Notifications</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Receive alerts when new companies matching your CGPA are added.</p>
          </div>

          <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600 rounded" />
        </div>

        {/* Security */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Supabase Authentication & Security</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Row Level Security (RLS) protects your private credentials.</p>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold">
            RLS Active
          </span>
        </div>
      </div>
    </div>
  );
}
