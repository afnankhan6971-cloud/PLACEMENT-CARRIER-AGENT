import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import ProfileAvatar from './ProfileAvatar';
import {
  LayoutDashboard,
  Users,
  Building2,
  SlidersHorizontal,
  Briefcase,
  FileCheck,
  Pin,
  BrainCircuit,
  Compass,
  LineChart,
  BellRing,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Students Roster', path: '/admin/students', icon: Users },
    { label: 'Companies', path: '/admin/companies', icon: Building2 },
    { label: 'Eligibility Rules Builder', path: '/admin/eligibility-rules', icon: SlidersHorizontal, badge: 'Rules' },
    { label: 'Job Roles', path: '/admin/job-roles', icon: Briefcase },
    { label: 'Resume Audits', path: '/admin/resumes', icon: FileCheck },
    { label: 'Applications', path: '/admin/applications', icon: Pin },
    { label: 'Skill Taxonomy', path: '/admin/skills', icon: BrainCircuit },
    { label: 'Career Roadmaps', path: '/admin/roadmaps', icon: Compass },
    { label: 'Analytics', path: '/admin/analytics', icon: LineChart },
    { label: 'Announcements', path: '/admin/notifications', icon: BellRing },
    { label: 'Settings', path: '/admin/settings', icon: Settings }
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out border-r bg-[#17121C] border-[#3A2D40] text-[#F8F3EA] flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Header & Logo */}
      <div className="h-16 border-b border-[#3A2D40] flex items-center justify-between px-4">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#C9824B] flex items-center justify-center shadow-lg shadow-[#C9824B]/20 text-[#17121C] font-bold text-lg">
              🛡️
            </div>
            <div>
              <h1 className="font-bold text-sm leading-tight text-[#F8F3EA] tracking-wide">PLACEMENT OFFICER</h1>
              <p className="text-[10px] text-[#3FA37C] font-semibold tracking-wider uppercase">Admin Portal</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-[#C9824B] flex items-center justify-center text-[#17121C] font-bold">
            🛡️
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-[#211827] hover:bg-[#2B2032] text-[#A396A8] hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Admin Profile Summary */}
      <div className="p-3 border-b border-[#3A2D40] bg-[#211827]/40">
        <div className="flex items-center space-x-3">
          <ProfileAvatar src={user?.avatar_url} name={user?.name || 'Dr. Rajesh Verma'} size="md" />
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="font-semibold text-xs text-[#F8F3EA] truncate">{user?.name || 'Dr. Rajesh Verma'}</p>
              <p className="text-[11px] text-[#C9824B] font-medium truncate">Placement Officer</p>
              <p className="text-[10px] text-[#A396A8] truncate">University Placement Cell</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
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
                    : 'text-[#A396A8] hover:bg-[#211827] hover:text-[#F8F3EA]'
                } ${collapsed ? 'justify-center' : 'justify-between'}`
              }
              title={collapsed ? item.label : undefined}
            >
              <div className="flex items-center space-x-3">
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && item.badge && (
                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-[#3FA37C]/20 text-[#3FA37C] border border-[#3FA37C]/30">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Switcher */}
      <div className="p-3 border-t border-[#3A2D40] space-y-2">
        <button
          onClick={() => navigate('/student/dashboard')}
          className={`w-full flex items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#211827] hover:bg-[#2B2032] text-[#E09A63] hover:text-white transition-colors ${
            collapsed ? 'justify-center' : 'justify-start space-x-2'
          }`}
          title="Switch to Student Portal"
        >
          <GraduationCap size={16} />
          {!collapsed && <span>Switch to Student Portal</span>}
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
