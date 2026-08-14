import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { usePlacement } from '../../contexts/PlacementContext';
import ProfileAvatar from './ProfileAvatar';
import {
  Sun,
  Moon,
  Bell,
  Search,
  Sparkles,
  User,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function TopNavbar({ onOpenAI, portalType = 'student' }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { unreadCount } = usePlacement();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (portalType === 'student') {
      navigate(`/student/companies?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate(`/admin/students?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  const isLight = theme === 'light';
  const themeTooltip = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';

  return (
    <header className="h-16 border-b border-[#D8CEC1] dark:border-[#3A2D40] bg-white/90 dark:bg-[#17121C]/90 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 transition-colors duration-300 text-[#211A24] dark:text-[#F8F3EA]">
      {/* Search Input */}
      <form onSubmit={handleSearchSubmit} className="relative w-48 sm:w-72 md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#625765] dark:text-[#A396A8]" size={16} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={portalType === 'student' ? "Search companies, jobs, skills..." : "Search student records, companies..."}
          className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-[#EFE6D8]/60 dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] focus:border-[#C9824B] focus:outline-none transition-all text-[#211A24] dark:text-[#F8F3EA] placeholder-[#625765] dark:placeholder-[#A396A8]"
        />
      </form>

      {/* Action Buttons */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* AI Assistant Quick Trigger */}
        <button
          onClick={onOpenAI}
          aria-label="Open AI Placement Copilot"
          className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] text-xs font-bold shadow-md shadow-[#C9824B]/20 transition-all hover:scale-105 active:scale-95"
        >
          <Sparkles size={15} />
          <span className="hidden sm:inline">AI Placement Copilot</span>
        </button>

        {/* Theme Switcher Toggle Button */}
        <button
          onClick={toggleTheme}
          title={themeTooltip}
          aria-label={themeTooltip}
          className="p-2.5 rounded-xl bg-[#EFE6D8] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] text-[#211A24] dark:text-[#EFE6D8] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-all duration-300 hover:scale-110 active:scale-90"
        >
          {isLight ? (
            <Moon size={18} className="text-[#211A24] transition-transform duration-300 transform rotate-0 hover:-rotate-12" />
          ) : (
            <Sun size={18} className="text-[#C9824B] transition-transform duration-300 transform rotate-0 hover:rotate-90" />
          )}
        </button>

        {/* Notifications Icon */}
        <button
          onClick={() => navigate(portalType === 'student' ? '/student/notifications' : '/admin/notifications')}
          aria-label="Notifications"
          title="Notifications"
          className="relative p-2.5 rounded-xl bg-[#EFE6D8] dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] text-[#211A24] dark:text-[#EFE6D8] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#B85C52] text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Profile Avatar & Interactive Menu Dropdown */}
        <div className="relative pl-1 border-l border-[#D8CEC1] dark:border-[#3A2D40]" ref={dropdownRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open profile menu"
            aria-expanded={menuOpen}
            className="flex items-center space-x-2 p-1 rounded-xl hover:bg-[#EFE6D8]/60 dark:hover:bg-[#211827] transition-colors focus:outline-none"
          >
            <ProfileAvatar src={user?.avatar_url} name={user?.name} size="md" />

            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold text-[#211A24] dark:text-[#F8F3EA] leading-tight flex items-center space-x-1">
                <span>{user?.name || 'Afnan Khan'}</span>
                <ChevronDown size={12} className={`text-[#C9824B] transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
              </p>
              <p className="text-[10px] text-[#C9824B] font-medium capitalize leading-none mt-0.5">{user?.role || 'Student'} Portal</p>
            </div>
          </button>

          {/* Profile Animated Dropdown */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#211827] border border-[#D8CEC1] dark:border-[#3A2D40] rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-[#D8CEC1] dark:border-[#3A2D40] mb-1">
                <p className="text-xs font-bold text-[#211A24] dark:text-[#F8F3EA] truncate">{user?.name || 'User'}</p>
                <p className="text-[10px] text-[#625765] dark:text-[#A396A8] truncate">{user?.email || 'user@example.com'}</p>
              </div>

              <Link
                to={portalType === 'student' ? '/student/profile' : '/admin/settings'}
                onClick={() => setMenuOpen(false)}
                className="flex items-center space-x-2.5 px-4 py-2 text-xs font-medium text-[#211A24] dark:text-[#F8F3EA] hover:bg-[#EFE6D8] dark:hover:bg-[#2B2032] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-colors"
              >
                <User size={15} />
                <span>My Profile</span>
              </Link>

              <Link
                to={portalType === 'student' ? '/student/dashboard' : '/admin/dashboard'}
                onClick={() => setMenuOpen(false)}
                className="flex items-center space-x-2.5 px-4 py-2 text-xs font-medium text-[#211A24] dark:text-[#F8F3EA] hover:bg-[#EFE6D8] dark:hover:bg-[#2B2032] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-colors"
              >
                <LayoutDashboard size={15} />
                <span>Dashboard</span>
              </Link>

              <Link
                to={portalType === 'student' ? '/student/settings' : '/admin/settings'}
                onClick={() => setMenuOpen(false)}
                className="flex items-center space-x-2.5 px-4 py-2 text-xs font-medium text-[#211A24] dark:text-[#F8F3EA] hover:bg-[#EFE6D8] dark:hover:bg-[#2B2032] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-colors"
              >
                <Settings size={15} />
                <span>Settings</span>
              </Link>

              <button
                onClick={() => {
                  toggleTheme();
                }}
                className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs font-medium text-[#211A24] dark:text-[#F8F3EA] hover:bg-[#EFE6D8] dark:hover:bg-[#2B2032] hover:text-[#C9824B] dark:hover:text-[#C9824B] transition-colors"
              >
                {isLight ? <Moon size={15} /> : <Sun size={15} className="text-[#C9824B]" />}
                <span>{themeTooltip}</span>
              </button>

              <div className="border-t border-[#D8CEC1] dark:border-[#3A2D40] my-1 pt-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs font-bold text-[#B85C52] hover:bg-[#B85C52]/10 transition-colors"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
