-- 🛡️ SUPABASE ROW LEVEL SECURITY (RLS) POLICIES

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eligibility_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eligibility_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current authenticated user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE user_id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. PROFILES POLICIES
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 2. COMPANIES POLICIES (Public read, Admin write)
CREATE POLICY "Anyone authenticated can view companies"
  ON public.companies FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Only admins can modify companies"
  ON public.companies FOR ALL
  USING (public.is_admin());

-- 3. ELIGIBILITY RULES POLICIES (Public read, Admin write)
CREATE POLICY "Anyone authenticated can view eligibility rules"
  ON public.eligibility_rules FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Only admins can modify eligibility rules"
  ON public.eligibility_rules FOR ALL
  USING (public.is_admin());

-- 4. ELIGIBILITY RESULTS POLICIES
CREATE POLICY "Students can view their own eligibility results"
  ON public.eligibility_results FOR SELECT
  USING (student_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) OR public.is_admin());

CREATE POLICY "Students can insert their own eligibility results"
  ON public.eligibility_results FOR INSERT
  WITH CHECK (student_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- 5. RESUMES POLICIES
CREATE POLICY "Students can access their own resumes"
  ON public.resumes FOR ALL
  USING (student_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) OR public.is_admin());

-- 6. JOB ROLES POLICIES
CREATE POLICY "Anyone authenticated can view job roles"
  ON public.job_roles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Only admins can manage job roles"
  ON public.job_roles FOR ALL
  USING (public.is_admin());

-- 7. APPLICATIONS POLICIES
CREATE POLICY "Students can manage their own job applications"
  ON public.applications FOR ALL
  USING (student_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) OR public.is_admin());

-- 8. NOTIFICATIONS POLICIES
CREATE POLICY "Users view notifications for them or target role"
  ON public.notifications FOR SELECT
  USING (user_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()) OR target_role = 'student' OR public.is_admin());
