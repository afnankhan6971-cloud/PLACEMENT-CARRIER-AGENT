import express from 'express';
import cors from 'cors';
import { evaluateStudentEligibility } from './services/eligibilityEngine.js';
import { analyzeResumeContent } from './services/resumeAnalyzer.js';
import { calculateJobMatch } from './services/jobMatcher.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Demo In-Memory Companies & Criteria Rules
const demoCompanies = [
  {
    id: 'c1',
    name: 'TechNova Solutions',
    industry: 'Enterprise Cloud & AI',
    website: 'https://technova.io',
    location: 'Bangalore, India',
    tier: 'Tier 1 Dream',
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
    website: 'https://codecraft.com',
    location: 'Hyderabad, India',
    tier: 'Tier 1 Super Dream',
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
    website: 'https://datasphere.ai',
    location: 'Pune, India',
    tier: 'Tier 2 Core',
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
    industry: 'IT Consulting Services',
    website: 'https://tcs.com',
    location: 'Pan India',
    tier: 'Mass IT Drive',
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
    website: 'https://infosys.com',
    location: 'Bangalore / Mysore',
    tier: 'Tier 2 Core',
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
    website: 'https://accenture.com',
    location: 'Gurugram, India',
    tier: 'Tier 1 Dream',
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

// Demo Job Roles
const demoJobs = [
  {
    id: 'j1',
    company_name: 'TechNova Solutions',
    role_name: 'Full Stack Developer',
    location: 'Bangalore',
    salary_range: '₹14 - 18 LPA',
    minimum_cgpa: 7.5,
    required_skills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Docker'],
    description: 'Build robust cloud applications and web platforms using modern JavaScript ecosystems.'
  },
  {
    id: 'j2',
    company_name: 'CodeCraft Labs',
    role_name: 'Software Engineer - FinTech',
    location: 'Hyderabad',
    salary_range: '₹22 - 28 LPA',
    minimum_cgpa: 8.0,
    required_skills: ['C++', 'Java', 'Data Structures & Algorithms', 'System Design', 'SQL'],
    description: 'Design ultra low-latency financial exchange modules and algorithmic execution platforms.'
  },
  {
    id: 'j3',
    company_name: 'DataSphere Systems',
    role_name: 'Data Analyst & Engineer',
    location: 'Pune',
    salary_range: '₹10 - 12 LPA',
    minimum_cgpa: 7.0,
    required_skills: ['Python', 'SQL', 'Pandas', 'Tableau', 'AWS S3', 'Machine Learning'],
    description: 'Construct data analytics pipelines and high-volume business intelligence dashboards.'
  },
  {
    id: 'j4',
    company_name: 'TCS Digital',
    role_name: 'Systems Engineer',
    location: 'Pan India',
    salary_range: '₹7 - 9 LPA',
    minimum_cgpa: 6.0,
    required_skills: ['Java', 'Python', 'SQL', 'HTML/CSS', 'Git'],
    description: 'Core IT systems development, maintenance, and client software optimization.'
  }
];

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Placement & Career Assistant API', timestamp: new Date() });
});

// 🎓 CORE ELIGIBILITY API ENDPOINT
app.post('/api/eligibility/check', (req, res) => {
  try {
    const { student, companyRule, companyName } = req.body;
    if (!student || !companyRule) {
      return res.status(400).json({ error: 'Missing student or companyRule in request body.' });
    }
    const result = evaluateStudentEligibility(student, companyRule, companyName);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🎓 BATCH COMPARISON ELIGIBILITY ENDPOINT
app.post('/api/eligibility/check-all', (req, res) => {
  try {
    const { student } = req.body;
    if (!student) {
      return res.status(400).json({ error: 'Missing student in request body.' });
    }

    const results = demoCompanies.map(comp => {
      const evaluation = evaluateStudentEligibility(student, comp.rule, comp.name);
      return {
        companyId: comp.id,
        companyName: comp.name,
        industry: comp.industry,
        tier: comp.tier,
        location: comp.location,
        eligible: evaluation.eligible,
        matchScore: evaluation.matchScore,
        passedCriteria: evaluation.passedCriteria,
        failedCriteria: evaluation.failedCriteria,
        summary: evaluation.summary
      };
    });

    res.json({ student, results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📄 RESUME ANALYZER API ENDPOINT
app.post('/api/resume/analyze', (req, res) => {
  try {
    const { resumeText, fileName, studentProfile } = req.body;
    const analysis = analyzeResumeContent(resumeText || '', fileName || 'Resume.pdf', studentProfile || {});
    res.json(analysis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 💼 JOB SUGGESTIONS & MATCHING API ENDPOINT
app.post('/api/jobs/match', (req, res) => {
  try {
    const { student } = req.body;
    const matches = demoJobs.map(job => calculateJobMatch(student || {}, job));
    res.json({ matches });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🏢 GET COMPANIES
app.get('/api/companies', (req, res) => {
  res.json({ companies: demoCompanies });
});

// 💼 GET JOBS
app.get('/api/jobs', (req, res) => {
  res.json({ jobs: demoJobs });
});

// 📊 ADMIN ANALYTICS API ENDPOINT
app.get('/api/admin/analytics', (req, res) => {
  res.json({
    totalStudents: 1248,
    totalCompanies: 42,
    totalEligibilityChecks: 8942,
    averageResumeScore: 76,
    totalApplications: 5231,
    selectedStudents: 312,
    branchBreakdown: [
      { branch: 'CSE', count: 520, eligiblePercent: 88 },
      { branch: 'IT', count: 340, eligiblePercent: 85 },
      { branch: 'ECE', count: 220, eligiblePercent: 74 },
      { branch: 'EEE', count: 168, eligiblePercent: 68 }
    ],
    skillDemand: [
      { skill: 'React', percentage: 85 },
      { skill: 'JavaScript', percentage: 92 },
      { skill: 'Python', percentage: 78 },
      { skill: 'SQL', percentage: 80 },
      { skill: 'AWS', percentage: 65 },
      { skill: 'Docker', percentage: 58 }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Placement & Career Assistant Backend running on http://localhost:${PORT}`);
});
