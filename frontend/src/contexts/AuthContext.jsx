import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

const AuthContext = createContext();

// Fictional Initial Demo Student Profile
const defaultDemoStudent = {
  id: 'demo-std-101',
  role: 'student',
  name: 'Aarav Sharma',
  email: 'student@example.com',
  phone: '+91 98765 43210',
  college: 'University Institute of Technology',
  branch: 'Computer Science & Engineering',
  cgpa: 8.20,
  backlogs: 0,
  percentage_10: 88.50,
  percentage_12: 86.00,
  graduation_year: 2026,
  github: 'https://github.com/aarav-sharma-dev',
  linkedin: 'https://linkedin.com/in/aarav-sharma',
  portfolio: 'https://aaravsharma.dev',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  skills: ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'SQL', 'Git']
};

// Fictional Initial Demo Admin Profile
const defaultDemoAdmin = {
  id: 'demo-adm-202',
  role: 'admin',
  name: 'Dr. Rajesh Verma',
  email: 'admin@example.com',
  phone: '+91 99887 76655',
  college: 'University Placement Office',
  designation: 'Head of Training & Placement Cell',
  avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('pca_user');
    return saved ? JSON.parse(saved) : defaultDemoStudent;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('pca_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('pca_user');
    }
  }, [user]);

  const loginAsStudent = async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      console.error('Login error:', error);
      throw error;
    }
    // Fetch the profile linked to this user
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', data.user.id)
      .single();
    if (profileError) {
      console.error('Profile fetch error:', profileError);
      throw profileError;
    }
    setUser(profile);
    return { success: true, role: 'student' };
  };

  const loginAsAdmin = async (email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setUser({ ...defaultDemoAdmin, email: email || 'admin@example.com' });
    setLoading(false);
    return { success: true, role: 'admin' };
  };

  const registerStudent = async (formData) => {
    setLoading(true);
    // 1️⃣ Sign up with Supabase Auth
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });
    if (signUpError) {
      setLoading(false);
      console.error('Sign‑up error:', signUpError);
      throw signUpError;
    }
    const userId = signUpData.user.id;
    // 2️⃣ Insert profile (exclude password fields)
    const profilePayload = {
      user_id: userId,
      name: formData.name,
      email: formData.email,
      branch: formData.branch,
      cgpa: Number(formData.cgpa),
      backlogs: Number(formData.backlogs),
      graduation_year: Number(formData.graduation_year),
      percentage_10: Number(formData.percentage_10),
      percentage_12: Number(formData.percentage_12),
    };
    const { error: profileError } = await supabase.from('profiles').insert(profilePayload);
    if (profileError) {
      // If profile insertion fails, try to delete the auth user to avoid orphans (client cannot delete; just sign out)
      await supabase.auth.signOut();
      setLoading(false);
      console.error('Profile insert error:', profileError);
      throw profileError;
    }
    // 3️⃣ Fetch the full profile record (including generated id, timestamps)
    const { data: profile, error: fetchError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (fetchError) {
      setLoading(false);
      console.error('Profile fetch error:', fetchError);
      throw fetchError;
    }
    setUser(profile);
    setLoading(false);
    return { success: true, emailConfirmed: !!signUpData.user?.email_confirmed_at };
  };

  const updateProfile = (updates) => {
    setUser(prev => ({
      ...prev,
      ...updates
    }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pca_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginAsStudent,
        loginAsAdmin,
        registerStudent,
        updateProfile,
        logout,
        isStudent: user?.role === 'student',
        isAdmin: user?.role === 'admin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
