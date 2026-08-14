# 🎓 Placement & Career Assistant Platform

A full-stack, production-grade placement management and career preparation platform designed to solve the **Placement Eligibility Engine** hackathon challenge and provide a complete ecosystem around it.

---

## ✨ Features Highlight

### 👨🎓 Student Portal (`/student/*`)
- **Placement Eligibility Engine**: Deterministic calculation verifying CGPA, backlogs, branch, 10th %, 12th %, and graduation batch with detailed pass/fail reason breakdowns.
- **Check All Companies Matrix**: Single-click batch evaluation comparing all corporate recruiters with search & eligibility filters.
- **Resume Analyzer**: ATS circular score breakdown (0-100) with section scoring and truthful actionable improvement recommendations.
- **Resume Version Manager**: Maintain multiple role-tailored resume versions (Software Engineer, Data Analyst, Full Stack).
- **Job Suggestion Engine**: Automated match percentage calculation + missing skill priority classification (High 🔴, Medium 🟠, Low 🟢).
- **Job Application Kanban Board**: Drag/move applications across `Saved`, `Applied`, `Shortlisted`, `Interview`, `Selected`, and `Rejected`.
- **Personalized Career Roadmap**: 6-month interactive milestone tracker with status persistence.
- **Placement Prep Hub**: Interactive modules for DSA, Aptitude, Core CS (DBMS, OS, CN, OOP), HR & Tech Interview questions.
- **Theme Switcher**: Dark mode 🌙 and Light mode ☀️ support.

### 🛡️ Admin Portal (`/admin/*`)
- **University Placement Command Center**: TPO metrics overview (1,248 students, 42 companies, 8,942 checks, 76% avg resume score).
- **Visual Rule Builder**: Drag/edit logical eligibility rules (`CGPA >= 7.0 AND Backlogs <= 0 AND Branch IN [...]`) without writing SQL.
- **Recruiter Drive Management**: Add/Edit/Delete company criteria and target roles.
- **Skill Demand Analytics**: Real-time branch eligibility charts & recruiter skill demand distributions.
- **Targeted Announcements**: Send notifications to specific student cohorts (e.g. CSE final year students).

---

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Lucide Icons, Canvas Confetti
- **Backend**: Node.js, Express.js REST API
- **Database & Services**: Supabase PostgreSQL, Row Level Security (RLS) Policies, Storage Buckets, Auth Integration

---

## ⚙️ Local Development Setup

### 1. Backend Server Setup
```bash
cd backend
npm install
npm start
# API server listens on http://localhost:5001
```

### 2. Frontend React Setup
```bash
cd frontend
npm install
npm run dev
# Vite dev server runs on http://localhost:3000
```

---

## 🔑 Preset Demo Accounts

| Role | Portal Link | Email | Password |
| :--- | :--- | :--- | :--- |
| **Student** | `/student/dashboard` | `student@example.com` | `password123` |
| **Admin** | `/admin/dashboard` | `admin@example.com` | `password123` |

---

## 📄 License & Hackathon Usage

Built for hackathon presentation and university placement automation.
