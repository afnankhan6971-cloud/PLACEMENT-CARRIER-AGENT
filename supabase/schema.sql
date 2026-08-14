-- 🎓 PLACEMENT & CAREER ASSISTANT - SUPABASE DATABASE SCHEMA
-- PostgreSQL schema for placement eligibility engine & career management

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Students & Admins)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  college VARCHAR(255) DEFAULT 'University Institute of Technology',
  branch VARCHAR(100) DEFAULT 'Computer Science & Engineering',
  cgpa NUMERIC(4,2) DEFAULT 8.20 CHECK (cgpa >= 0 AND cgpa <= 10),
  backlogs INT DEFAULT 0 CHECK (backlogs >= 0),
  percentage_10 NUMERIC(5,2) DEFAULT 88.50 CHECK (percentage_10 >= 0 AND percentage_10 <= 100),
  percentage_12 NUMERIC(5,2) DEFAULT 86.00 CHECK (percentage_12 >= 0 AND percentage_12 <= 100),
  graduation_year INT DEFAULT 2026,
  github VARCHAR(255),
  linkedin VARCHAR(255),
  portfolio VARCHAR(255),
  avatar_url TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. COMPANIES TABLE
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  industry VARCHAR(100) NOT NULL,
  description TEXT,
  website VARCHAR(255),
  location VARCHAR(255),
  logo_url TEXT,
  tier VARCHAR(50) DEFAULT 'Tier 1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ELIGIBILITY RULES TABLE
CREATE TABLE IF NOT EXISTS public.eligibility_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  min_cgpa NUMERIC(4,2) NOT NULL DEFAULT 7.00,
  max_backlogs INT NOT NULL DEFAULT 0,
  min_10th NUMERIC(5,2) NOT NULL DEFAULT 60.00,
  min_12th NUMERIC(5,2) NOT NULL DEFAULT 60.00,
  eligible_branches JSONB NOT NULL DEFAULT '["Computer Science & Engineering", "Information Technology", "Electronics & Communication"]'::jsonb,
  graduation_years JSONB NOT NULL DEFAULT '[2026, 2027]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ELIGIBILITY RESULTS HISTORY TABLE
CREATE TABLE IF NOT EXISTS public.eligibility_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  eligible BOOLEAN NOT NULL,
  score INT DEFAULT 0,
  passed_criteria JSONB DEFAULT '[]'::jsonb,
  failed_criteria JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. RESUMES TABLE
CREATE TABLE IF NOT EXISTS public.resumes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  version VARCHAR(100) DEFAULT 'Version 1.0',
  score INT DEFAULT 75,
  is_primary BOOLEAN DEFAULT false,
  section_scores JSONB DEFAULT '{"ats": 80, "skills": 75, "projects": 70, "experience": 65, "formatting": 85}'::jsonb,
  suggestions JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. JOB ROLES TABLE
CREATE TABLE IF NOT EXISTS public.job_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
  role_name VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  salary_range VARCHAR(100),
  required_skills JSONB DEFAULT '[]'::jsonb,
  minimum_cgpa NUMERIC(4,2) DEFAULT 7.00,
  eligible_branches JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. SKILLS TAXONOMY TABLE
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(100) NOT NULL,
  difficulty VARCHAR(50) DEFAULT 'Intermediate',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. STUDENT SKILLS TABLE
CREATE TABLE IF NOT EXISTS public.student_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES public.skills(id) ON DELETE CASCADE,
  proficiency VARCHAR(50) DEFAULT 'Intermediate',
  status VARCHAR(50) DEFAULT 'Mastered',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. JOB MATCHES TABLE
CREATE TABLE IF NOT EXISTS public.job_matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_role_id UUID REFERENCES public.job_roles(id) ON DELETE CASCADE,
  match_percentage INT NOT NULL DEFAULT 0,
  matching_skills JSONB DEFAULT '[]'::jsonb,
  missing_skills JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. JOB APPLICATIONS TRACKER TABLE
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_role_id UUID REFERENCES public.job_roles(id) ON DELETE CASCADE,
  status VARCHAR(50) NOT NULL DEFAULT 'Applied' CHECK (status IN ('Saved', 'Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected')),
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CAREER PROGRESS TABLE
CREATE TABLE IF NOT EXISTS public.career_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  milestone_id VARCHAR(100) NOT NULL,
  month_title VARCHAR(100) NOT NULL,
  topic VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'In Progress' CHECK (status IN ('Not Started', 'In Progress', 'Completed')),
  completed_at TIMESTAMPTZ
);

-- 12. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(50) DEFAULT 'info',
  read BOOLEAN DEFAULT false,
  target_role VARCHAR(20) DEFAULT 'student',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for maximum query performance
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_eligibility_results_student ON public.eligibility_results(student_id);
CREATE INDEX IF NOT EXISTS idx_applications_student ON public.applications(student_id);
CREATE INDEX IF NOT EXISTS idx_resumes_student ON public.resumes(student_id);
