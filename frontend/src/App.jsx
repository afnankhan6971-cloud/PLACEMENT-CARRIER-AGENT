import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PlacementProvider } from './contexts/PlacementContext';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';

// Public & Auth Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfilePage from './pages/student/StudentProfilePage';
import PlacementEligibilityEnginePage from './pages/student/PlacementEligibilityEnginePage';
import ResumeAnalyzerPage from './pages/student/ResumeAnalyzerPage';
import ResumeBuilderPage from './pages/student/ResumeBuilderPage';
import JobSuggestionsPage from './pages/student/JobSuggestionsPage';
import JobDetailPage from './pages/student/JobDetailPage';
import SkillGapPage from './pages/student/SkillGapPage';
import CareerRoadmapPage from './pages/student/CareerRoadmapPage';
import CompanyDirectoryPage from './pages/student/CompanyDirectoryPage';
import ApplicationsPage from './pages/student/ApplicationsPage';
import PlacementPrepPage from './pages/student/PlacementPrepPage';
import NotificationsPage from './pages/student/NotificationsPage';
import SettingsPage from './pages/student/SettingsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudentsPage from './pages/admin/AdminStudentsPage';
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage';
import AdminEligibilityRulesPage from './pages/admin/AdminEligibilityRulesPage';
import AdminJobRolesPage from './pages/admin/AdminJobRolesPage';
import AdminSkillsPage from './pages/admin/AdminSkillsPage';
import AdminResumesPage from './pages/admin/AdminResumesPage';
import AdminRoadmapsPage from './pages/admin/AdminRoadmapsPage';
import AdminApplicationsPage from './pages/admin/AdminApplicationsPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminNotificationsPage from './pages/admin/AdminNotificationsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

// Protected Route Helpers
const StudentRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PlacementProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />

              {/* Student Portal Routes */}
              <Route
                path="/student"
                element={
                  <StudentRoute>
                    <StudentLayout />
                  </StudentRoute>
                }
              >
                <Route index element={<Navigate to="/student/dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="profile" element={<StudentProfilePage />} />
                <Route path="eligibility" element={<PlacementEligibilityEnginePage />} />
                <Route path="resume-analyzer" element={<ResumeAnalyzerPage />} />
                <Route path="resume-builder" element={<ResumeBuilderPage />} />
                <Route path="job-suggestions" element={<JobSuggestionsPage />} />
                <Route path="job/:jobId" element={<JobDetailPage />} />
                <Route path="skill-gap" element={<SkillGapPage />} />
                <Route path="roadmap" element={<CareerRoadmapPage />} />
                <Route path="companies" element={<CompanyDirectoryPage />} />
                <Route path="applications" element={<ApplicationsPage />} />
                <Route path="prep" element={<PlacementPrepPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<SettingsPage />} />
              </Route>

              {/* Admin Portal Routes */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminLayout />
                  </AdminRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="students" element={<AdminStudentsPage />} />
                <Route path="companies" element={<AdminCompaniesPage />} />
                <Route path="eligibility-rules" element={<AdminEligibilityRulesPage />} />
                <Route path="job-roles" element={<AdminJobRolesPage />} />
                <Route path="skills" element={<AdminSkillsPage />} />
                <Route path="resumes" element={<AdminResumesPage />} />
                <Route path="roadmaps" element={<AdminRoadmapsPage />} />
                <Route path="applications" element={<AdminApplicationsPage />} />
                <Route path="analytics" element={<AdminAnalyticsPage />} />
                <Route path="notifications" element={<AdminNotificationsPage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </PlacementProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
