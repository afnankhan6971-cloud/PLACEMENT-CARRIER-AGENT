import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { GraduationCap, ShieldCheck, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState('student');
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('password123');
  const { loginAsStudent, loginAsAdmin, loading } = useAuth();
  const navigate = useNavigate();

  const handleRoleSwitch = (role) => {
    setActiveRole(role);
    if (role === 'student') {
      setEmail('student@example.com');
    } else {
      setEmail('admin@example.com');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (activeRole === 'student') {
      await loginAsStudent(email, password);
      navigate('/student/dashboard');
    } else {
      await loginAsAdmin(email, password);
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#17121C] text-[#F8F3EA] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C9824B]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#3FA37C]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#211827] border border-[#3A2D40] backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#C9824B] flex items-center justify-center text-[#17121C] text-2xl shadow-lg shadow-[#C9824B]/20">
            🎓
          </div>
          <h2 className="text-2xl font-black text-[#F8F3EA] tracking-tight">Welcome Back</h2>
          <p className="text-xs text-[#A396A8] mt-1">Sign in to your Placement & Career Portal</p>
        </div>

        {/* Role Toggle Selector */}
        <div className="flex rounded-2xl bg-[#17121C] p-1.5 border border-[#3A2D40] mb-6">
          <button
            type="button"
            onClick={() => handleRoleSwitch('student')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeRole === 'student'
                ? 'bg-[#C9824B] text-[#17121C] shadow-lg'
                : 'text-[#A396A8] hover:text-white'
            }`}
          >
            <GraduationCap size={16} />
            <span>Student Portal</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch('admin')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeRole === 'admin'
                ? 'bg-[#3FA37C] text-[#17121C] shadow-lg'
                : 'text-[#A396A8] hover:text-white'
            }`}
          >
            <ShieldCheck size={16} />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#EFE6D8] mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-[#F8F3EA] placeholder-[#A396A8] focus:border-[#C9824B] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-[#EFE6D8]">Password</label>
              <Link to="/forgot-password" className="text-[11px] font-medium text-[#C9824B] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A396A8]" size={16} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#17121C] border border-[#3A2D40] text-xs text-[#F8F3EA] placeholder-[#A396A8] focus:border-[#C9824B] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Preset Demo Credentials Badge */}
          <div className="p-3 rounded-xl bg-[#17121C] border border-[#3A2D40] text-[11px] text-[#A396A8] flex items-center justify-between">
            <div>
              <span className="font-semibold text-[#F8F3EA]">Demo Login Preset:</span>
              <p className="text-[10px] text-[#A396A8]">{activeRole === 'student' ? 'student@example.com' : 'admin@example.com'}</p>
            </div>
            <span className="text-[#3FA37C] font-bold flex items-center space-x-1">
              <CheckCircle2 size={12} />
              <span>Ready</span>
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-xl transition-all flex items-center justify-center space-x-2 ${
              activeRole === 'student'
                ? 'bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C]'
                : 'bg-[#3FA37C] hover:bg-[#6FC6A0] text-[#17121C]'
            }`}
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to {activeRole === 'student' ? 'Student' : 'Admin'} Portal</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-[#A396A8] mt-6">
          Don't have a student account?{' '}
          <Link to="/signup" className="text-[#C9824B] font-bold hover:underline">
            Register Student Profile
          </Link>
        </p>
      </div>
    </div>
  );
}
