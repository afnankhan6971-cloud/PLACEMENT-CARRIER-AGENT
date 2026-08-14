-- 🌿 SUPABASE DEMO DATA SEED SCRIPT
-- Realistic placement drives, criteria rules, job roles, and demo student data

-- 1. SEED COMPANIES
INSERT INTO public.companies (id, name, industry, description, website, location, logo_url, tier) VALUES
('c1111111-1111-1111-1111-111111111111', 'TechNova Solutions', 'Enterprise Software & Cloud', 'Global cloud automation and AI software engineering solutions.', 'https://technova.io', 'Bangalore, India', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100', 'Tier 1 Dream'),
('c2222222-2222-2222-2222-222222222222', 'CodeCraft Labs', 'Full Stack & FinTech', 'Leading digital banking platforms and high-frequency trading software.', 'https://codecraft.com', 'Hyderabad, India', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100', 'Tier 1 Super Dream'),
('c3333333-3333-3333-3333-333333333333', 'DataSphere Systems', 'Data Analytics & AI', 'Advanced Big Data pipelines and machine learning intelligence systems.', 'https://datasphere.ai', 'Pune, India', 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=100', 'Tier 2 Core'),
('c4444444-4444-4444-4444-444444444444', 'TCS Digital', 'IT Consulting & Services', 'Tata Consultancy Services flagship innovation & digital software division.', 'https://tcs.com', 'Pan India', 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100', 'Mass IT Drive'),
('c5555555-5555-5555-5555-555555555555', 'Infosys Specialist Program', 'Digital Transformation', 'Premier development program for high-impact software architects.', 'https://infosys.com', 'Bangalore / Mysore', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100', 'Tier 2 Core'),
('c6666666-6666-6666-6666-666666666666', 'Accenture AI & Labs', 'Technology Consulting', 'Pioneering generative AI and next-gen infrastructure implementations.', 'https://accenture.com', 'Gurugram, India', 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100', 'Tier 1 Dream')
ON CONFLICT (id) DO NOTHING;

-- 2. SEED ELIGIBILITY RULES
INSERT INTO public.eligibility_rules (id, company_id, min_cgpa, max_backlogs, min_10th, min_12th, eligible_branches, graduation_years) VALUES
('r1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 7.50, 0, 70.00, 70.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication"]', '[2026, 2027]'),
('r2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 8.00, 0, 75.00, 75.00, '["Computer Science & Engineering", "Information Technology"]', '[2026]'),
('r3333333-3333-3333-3333-333333333333', 'c3333333-3333-3333-3333-333333333333', 7.00, 1, 65.00, 65.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical & Electronics"]', '[2026, 2027]'),
('r4444444-4444-4444-4444-444444444444', 'c4444444-4444-4444-4444-444444444444', 6.00, 2, 60.00, 60.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Civil Engineering"]', '[2026]'),
('r5555555-5555-5555-5555-555555555555', 'c5555555-5555-5555-5555-555555555555', 6.50, 0, 60.00, 65.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication"]', '[2026]'),
('r6666666-6666-6666-6666-666666666666', 'c6666666-6666-6666-6666-666666666666', 7.20, 0, 65.00, 65.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication"]', '[2026, 2027]')
ON CONFLICT (id) DO NOTHING;

-- 3. SEED JOB ROLES
INSERT INTO public.job_roles (id, company_id, role_name, description, location, salary_range, required_skills, minimum_cgpa, eligible_branches) VALUES
('j1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'Full Stack Developer', 'Design and implement high-performance React frontends and Node.js microservices.', 'Bangalore', '₹14 - 18 LPA', '["React", "Node.js", "JavaScript", "TypeScript", "PostgreSQL", "Docker"]', 7.50, '["Computer Science & Engineering", "Information Technology"]'),
('j2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 'Software Engineer - FinTech', 'Build real-time trading engines and low-latency API gateways.', 'Hyderabad', '₹22 - 28 LPA', '["C++", "Java", "Data Structures", "System Design", "Kafka", "SQL"]', 8.00, '["Computer Science & Engineering"]'),
('j3333333-3333-3333-3333-333333333333', 'c3333333-3333-3333-3333-333333333333', 'Data Analyst & Engineer', 'Architect ETL data pipelines and generate predictive analytical models.', 'Pune', '₹10 - 12 LPA', '["Python", "SQL", "Pandas", "Tableau", "AWS S3", "Scikit-Learn"]', 7.00, '["Computer Science & Engineering", "Information Technology", "Electronics & Communication"]'),
('j4444444-4444-4444-4444-444444444444', 'c4444444-4444-4444-4444-444444444444', 'Systems Engineer (Digital)', 'Deploy scalable IT infrastructure, web apps, and enterprise database integrations.', 'Pan India', '₹7 - 9 LPA', '["Java", "Python", "SQL", "HTML/CSS", "Git"]', 6.00, '["All Engineering Branches"]')
ON CONFLICT (id) DO NOTHING;

-- 4. SEED SKILLS TAXONOMY
INSERT INTO public.skills (id, name, category, difficulty) VALUES
(gen_random_uuid(), 'React', 'Frontend', 'Intermediate'),
(gen_random_uuid(), 'Node.js', 'Backend', 'Intermediate'),
(gen_random_uuid(), 'JavaScript', 'Programming', 'Beginner'),
(gen_random_uuid(), 'TypeScript', 'Programming', 'Intermediate'),
(gen_random_uuid(), 'PostgreSQL', 'Database', 'Intermediate'),
(gen_random_uuid(), 'Docker', 'DevOps', 'Advanced'),
(gen_random_uuid(), 'AWS', 'Cloud', 'Advanced'),
(gen_random_uuid(), 'Python', 'Programming', 'Beginner'),
(gen_random_uuid(), 'Data Structures & Algorithms', 'Core CS', 'Advanced'),
(gen_random_uuid(), 'System Design', 'Core CS', 'Advanced')
ON CONFLICT (name) DO NOTHING;

-- 5. SEED NOTIFICATIONS
INSERT INTO public.notifications (id, user_id, title, message, type, read, target_role) VALUES
(gen_random_uuid(), NULL, '🎉 TechNova Drive Announced', 'TechNova Solutions has launched its 2026 Campus Hiring Drive for Full Stack Developers.', 'info', false, 'student'),
(gen_random_uuid(), NULL, '📄 Resume Analyzer Updated', 'New ATS scoring algorithms are active. Check your updated score on your dashboard!', 'success', false, 'student'),
(gen_random_uuid(), NULL, '⚡ Application Update', 'Your application for CodeCraft Labs has been shortlisted for Interview Round 1.', 'warning', false, 'student');
