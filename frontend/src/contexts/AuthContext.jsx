import React, { createContext, useContext, useState, useEffect } from 'react';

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
    // Simulate auth latency
    await new Promise(r => setTimeout(r, 600));
    setUser({ ...defaultDemoStudent, email: email || 'student@example.com' });
    setLoading(false);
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
    await new Promise(r => setTimeout(r, 700));
    const newStudent = {
      ...defaultDemoStudent,
      id: 'std-' + Date.now(),
      name: formData.name || 'New Student',
      email: formData.email,
      branch: formData.branch || 'Computer Science & Engineering',
      cgpa: Number(formData.cgpa) || 7.5,
      backlogs: Number(formData.backlogs) || 0,
      graduation_year: Number(formData.graduation_year) || 2026,
      percentage_10: Number(formData.percentage_10) || 80,
      percentage_12: Number(formData.percentage_12) || 80
    };
    setUser(newStudent);
    setLoading(false);
    return { success: true };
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
