import React, { createContext, useContext, useState, useEffect } from 'react';

const PlacementContext = createContext();

const initialCompanies = [
  {
    id: 'c1',
    name: 'TechNova Solutions',
    industry: 'Enterprise Cloud & AI',
    description: 'Global cloud automation and generative AI software engineering.',
    website: 'https://technova.io',
    location: 'Bangalore, India',
    tier: 'Tier 1 Dream',
    logo_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100',
    rule: {
      min_cgpa: 7.5,
      max_backlogs: 0,
      min_10th: 70,
      min_12th: 70,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication'],
      graduation_years: [2026, 2027]
    }
  },
  {
    id: 'c2',
    name: 'CodeCraft Labs',
    industry: 'Full Stack & FinTech',
    description: 'High-frequency algorithmic trading engines and digital banking suites.',
    website: 'https://codecraft.com',
    location: 'Hyderabad, India',
    tier: 'Tier 1 Super Dream',
    logo_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100',
    rule: {
      min_cgpa: 8.0,
      max_backlogs: 0,
      min_10th: 75,
      min_12th: 75,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology'],
      graduation_years: [2026]
    }
  },
  {
    id: 'c3',
    name: 'DataSphere Systems',
    industry: 'Data Analytics & AI',
    description: 'Enterprise data lakes and real-time business intelligence solutions.',
    website: 'https://datasphere.ai',
    location: 'Pune, India',
    tier: 'Tier 2 Core',
    logo_url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=100',
    rule: {
      min_cgpa: 7.0,
      max_backlogs: 1,
      min_10th: 65,
      min_12th: 65,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication', 'Electrical & Electronics'],
      graduation_years: [2026, 2027]
    }
  },
  {
    id: 'c4',
    name: 'TCS Digital',
    industry: 'IT Consulting & Services',
    description: 'Tata Consultancy Services premium digital engineering hiring drive.',
    website: 'https://tcs.com',
    location: 'Pan India',
    tier: 'Mass IT Drive',
    logo_url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100',
    rule: {
      min_cgpa: 6.0,
      max_backlogs: 2,
      min_10th: 60,
      min_12th: 60,
      eligible_branches: ['All Engineering Branches'],
      graduation_years: [2026]
    }
  },
  {
    id: 'c5',
    name: 'Infosys Specialist Program',
    industry: 'Digital Transformation',
    description: 'Specialist Programmer role for next-generation platform architects.',
    website: 'https://infosys.com',
    location: 'Bangalore / Mysore',
    tier: 'Tier 2 Core',
    logo_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100',
    rule: {
      min_cgpa: 6.5,
      max_backlogs: 0,
      min_10th: 60,
      min_12th: 65,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication'],
      graduation_years: [2026]
    }
  },
  {
    id: 'c6',
    name: 'Accenture AI & Labs',
    industry: 'Technology Consulting',
    description: 'Emerging tech implementation and generative AI architecture solutions.',
    website: 'https://accenture.com',
    location: 'Gurugram, India',
    tier: 'Tier 1 Dream',
    logo_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100',
    rule: {
      min_cgpa: 7.2,
      max_backlogs: 0,
      min_10th: 65,
      min_12th: 65,
      eligible_branches: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication'],
      graduation_years: [2026, 2027]
    }
  }
];

const initialResumes = [
  {
    id: 'r-v1',
    fileName: 'Aarav_Sharma_FullStack_Resume.pdf',
    versionName: 'Full Stack Resume v3 (Primary)',
    versionNumber: 'v3.0',
    score: 88,
    isPrimary: true,
    sectionScores: { ats: 90, skills: 88, projects: 85, experience: 80, education: 92, achievements: 85, links: 95, formatting: 90 },
    suggestions: [
      { category: 'Projects', action: 'Quantify metrics for database query optimizations in backend project.' },
      { category: 'Skills', action: 'Add Docker & AWS keywords under Cloud & DevOps section.' }
    ],
    updatedAt: '2026-08-10'
  },
  {
    id: 'r-v2',
    fileName: 'Aarav_Sharma_DataAnalyst.pdf',
    versionName: 'Data Analyst Focus Resume',
    versionNumber: 'v2.0',
    score: 81,
    isPrimary: false,
    sectionScores: { ats: 82, skills: 85, projects: 78, experience: 75, education: 90, achievements: 80, links: 85, formatting: 85 },
    suggestions: [
      { category: 'Links', action: 'Link your Kaggle data notebooks alongside GitHub.' }
    ],
    updatedAt: '2026-07-28'
  },
  {
    id: 'r-v3',
    fileName: 'Aarav_Sharma_General_2026.pdf',
    versionName: 'General Campus Placement Resume',
    versionNumber: 'v1.0',
    score: 72,
    isPrimary: false,
    sectionScores: { ats: 70, skills: 72, projects: 68, experience: 65, education: 85, achievements: 65, links: 75, formatting: 80 },
    suggestions: [
      { category: 'Formatting', action: 'Standardize bullet point action verbs.' }
    ],
    updatedAt: '2026-06-15'
  }
];

const initialApplications = [
  {
    id: 'app-1',
    jobId: 'j1',
    companyName: 'TechNova Solutions',
    roleName: 'Full Stack Developer',
    location: 'Bangalore',
    salary: '₹14 - 18 LPA',
    status: 'Interview',
    appliedAt: '2026-08-01',
    matchScore: 92
  },
  {
    id: 'app-2',
    jobId: 'j2',
    companyName: 'CodeCraft Labs',
    roleName: 'Software Engineer - FinTech',
    location: 'Hyderabad',
    salary: '₹22 - 28 LPA',
    status: 'Shortlisted',
    appliedAt: '2026-08-05',
    matchScore: 87
  },
  {
    id: 'app-3',
    jobId: 'j3',
    companyName: 'DataSphere Systems',
    roleName: 'Data Analyst & Engineer',
    location: 'Pune',
    salary: '₹10 - 12 LPA',
    status: 'Applied',
    appliedAt: '2026-08-08',
    matchScore: 78
  },
  {
    id: 'app-4',
    jobId: 'j4',
    companyName: 'TCS Digital',
    roleName: 'Systems Engineer',
    location: 'Pan India',
    salary: '₹7 - 9 LPA',
    status: 'Saved',
    appliedAt: '2026-08-12',
    matchScore: 95
  }
];

const initialRoadmap = [
  { month: 1, title: 'Month 1', topic: 'Modern JavaScript & Async Patterns', status: 'Completed', tasks: ['Master ES6+, Async/Await, Closures', 'Build Async Fetch Dashboard project', 'Update resume with JS metrics'] },
  { month: 2, title: 'Month 2', topic: 'React.js & State Management', status: 'Completed', tasks: ['Learn Context API, Hooks, Custom Hooks', 'Build Placement Assistant UI', 'Deploy live portfolio demo'] },
  { month: 3, title: 'Month 3', topic: 'Node.js, Express & REST APIs', status: 'In Progress', tasks: ['Architect RESTful Express endpoints', 'Implement JWT & RBAC Middleware', 'Integrate Database ORM / Client'] },
  { month: 4, title: 'Month 4', topic: 'PostgreSQL & Database Modeling', status: 'Not Started', tasks: ['Design 3NF relational schemas', 'Write complex JOINs & Indexing rules', 'Integrate Supabase Database'] },
  { month: 5, title: 'Month 5', topic: 'System Design & Data Structures', status: 'Not Started', tasks: ['Solve 100+ LeetCode DSA problems', 'Master Cache, Load Balancers, Queues', 'Conduct 3 Mock Interviews'] },
  { month: 6, title: 'Month 6', topic: 'Docker Containers & Cloud Deployment', status: 'Not Started', tasks: ['Containerize full stack app with Docker', 'Deploy on Vercel & AWS EC2', 'Final Resume ATS Audit'] }
];

const initialNotifications = [
  { id: 'n1', title: '🎉 TechNova Hiring Drive Live', message: 'TechNova has launched its placement drive for 2026 graduates.', time: '2 hours ago', read: false },
  { id: 'n2', title: '📄 Resume Score Audit', message: 'Your ATS score improved to 88/100 after adding project links!', time: '1 day ago', read: false },
  { id: 'n3', title: '⚡ Skill Gap Insight', message: 'You have 3 missing high-priority skills for FinTech roles.', time: '3 days ago', read: true }
];

export const PlacementProvider = ({ children }) => {
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem('pca_companies');
    return saved ? JSON.parse(saved) : initialCompanies;
  });

  const [resumes, setResumes] = useState(() => {
    const saved = localStorage.getItem('pca_resumes');
    return saved ? JSON.parse(saved) : initialResumes;
  });

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('pca_apps');
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [roadmap, setRoadmap] = useState(() => {
    const saved = localStorage.getItem('pca_roadmap');
    return saved ? JSON.parse(saved) : initialRoadmap;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('pca_notifs');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('pca_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('pca_resumes', JSON.stringify(resumes));
  }, [resumes]);

  useEffect(() => {
    localStorage.setItem('pca_apps', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('pca_roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

  useEffect(() => {
    localStorage.setItem('pca_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Actions
  const updateCompanyRule = (companyId, newRule) => {
    setCompanies(prev => prev.map(c => c.id === companyId ? { ...c, rule: { ...c.rule, ...newRule } } : c));
  };

  const addCompany = (newCompany) => {
    setCompanies(prev => [...prev, { ...newCompany, id: 'c-' + Date.now() }]);
  };

  const deleteCompany = (companyId) => {
    setCompanies(prev => prev.filter(c => c.id !== companyId));
  };

  const addResume = (resumeObj) => {
    setResumes(prev => [resumeObj, ...prev]);
  };

  const setPrimaryResume = (resumeId) => {
    setResumes(prev => prev.map(r => ({ ...r, isPrimary: r.id === resumeId })));
  };

  const deleteResume = (resumeId) => {
    setResumes(prev => prev.filter(r => r.id !== resumeId));
  };

  const updateApplicationStatus = (appId, newStatus) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
  };

  const addApplication = (appObj) => {
    setApplications(prev => [...prev, { ...appObj, id: 'app-' + Date.now(), status: 'Applied', appliedAt: new Date().toISOString().split('T')[0] }]);
  };

  const toggleMilestoneStatus = (monthNumber) => {
    setRoadmap(prev => prev.map(m => {
      if (m.month === monthNumber) {
        const nextStatus = m.status === 'Completed' ? 'In Progress' : m.status === 'In Progress' ? 'Not Started' : 'Completed';
        return { ...m, status: nextStatus };
      }
      return m;
    }));
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const addAnnouncement = (title, message) => {
    const newNotif = {
      id: 'n-' + Date.now(),
      title,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <PlacementContext.Provider
      value={{
        companies,
        resumes,
        applications,
        roadmap,
        notifications,
        unreadCount,
        updateCompanyRule,
        addCompany,
        deleteCompany,
        addResume,
        setPrimaryResume,
        deleteResume,
        updateApplicationStatus,
        addApplication,
        toggleMilestoneStatus,
        markNotificationRead,
        addAnnouncement
      }}
    >
      {children}
    </PlacementContext.Provider>
  );
};

export const usePlacement = () => useContext(PlacementContext);
