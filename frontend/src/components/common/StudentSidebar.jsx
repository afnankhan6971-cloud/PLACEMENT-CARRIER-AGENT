import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { usePlacement } from '../../contexts/PlacementContext';
import ProfileAvatar from './ProfileAvatar';
import {
  Home,
  User,
  GraduationCap,
  FileText,
  Sparkles,
  Briefcase,
  BarChart3,
  Rocket,
  Building2,
  ClipboardList,
  Target,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function StudentSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const { unreadCount } = usePlacement();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/student/dashboard', icon: Home },
    { label: 'My Profile', path: '/student/profile', icon: User },
    { label: 'Placement Eligibility', path: '/student/eligibility', icon: GraduationCap, badge: 'Core' },
    { label: 'Resume Analyzer', path: '/student/resume-analyzer', icon: FileText },
    { label: 'Resume Builder', path: '/student/resume-builder', icon: Sparkles },
    { label: 'Job Suggestions', path: '/student/job-suggestions', icon: Briefcase },
    { label: 'Skill Gap', path: '/student/skill-gap', icon: BarChart3 },
    { label: 'Career Roadmap', path: '/student/roadmap', icon: Rocket },
    { label: 'Companies', path: '/student/companies', icon: Building2 },
    { label: 'Applications', path: '/student/applications', icon: ClipboardList },
    { label: 'Placement Prep', path: '/student/prep', icon: Target },
    { label: 'Notifications', path: '/student/notifications', icon: Bell, count: unreadCount },
    { label: 'Settings', path: '/student/settings', icon: Settings }
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out border-r bg-[#211827] border-[#3A2D40] text-[#F8F3EA] flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header & Logo */}
      <div className="h-16 border-b border-[#3A2D40] flex items-center justify-between px-4">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#C9824B] flex items-center justify-center shadow-lg shadow-[#C9824B]/20 text-[#17121C] font-bold text-lg">
              🎓
            </div>
            <div>
              <h1 className="font-bold text-sm leading-tight text-[#F8F3EA] tracking-wide">PLACEMENT</h1>
              <p className="text-[10px] text-[#E09A63] font-semibold tracking-wider uppercase">Student Portal</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-[#C9824B] flex items-center justify-center text-[#17121C] font-bold">
            🎓
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-[#2B2032] hover:bg-[#3A2D40] text-[#A396A8] hover:text-white transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Profile Card Summary */}
      <div className="p-3 border-b border-[#3A2D40] bg-[#17121C]/60">
        <div className="flex items-center space-x-3">
          <ProfileAvatar src={user?.avatar_url} name={user?.name} size="md" />
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="font-semibold text-xs text-[#F8F3EA] truncate">{user?.name || 'Student Name'}</p>
              <p className="text-[11px] text-[#A396A8] truncate">{user?.branch?.split(' ')[0] || 'CSE'} • {user?.graduation_year || 2026}</p>
              <div className="mt-1 flex items-center space-x-1 text-[10px] text-[#3FA37C] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3FA37C] animate-pulse"></span>
                <span>CGPA: {user?.cgpa || '8.20'}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2 py-3 overflow-y-auto space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#C9824B] text-[#17121C] font-bold shadow-md shadow-[#C9824B]/20'
                    : 'text-[#A396A8] hover:bg-[#2B2032] hover:text-[#F8F3EA]'
                } ${collapsed ? 'justify-center' : 'justify-between'}`
              }
              title={collapsed ? item.label : undefined}
            >
              <div className="flex items-center space-x-3">
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && (
                <div className="flex items-center space-x-1.5">
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-[#3FA37C]/20 text-[#3FA37C] border border-[#3FA37C]/30">
                      {item.badge}
                    </span>
                  )}
                  {item.count > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-[#B85C52] text-white">
                      {item.count}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Role Switch Shortcut / Logout */}
      <div className="p-3 border-t border-[#3A2D40] space-y-2">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className={`w-full flex items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#2B2032] hover:bg-[#3A2D40] text-[#E09A63] hover:text-white transition-colors ${
            collapsed ? 'justify-center' : 'justify-start space-x-2'
          }`}
          title="Switch to Admin Portal Demo"
        >
          <ShieldCheck size={16} />
          {!collapsed && <span>Switch to Admin Portal</span>}
        </button>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center px-3 py-2 rounded-lg text-xs font-medium text-[#B85C52] hover:bg-[#B85C52]/10 transition-colors ${
            collapsed ? 'justify-center' : 'justify-start space-x-2'
          }`}
          title="Logout"
        >
          <LogOut size={16} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
