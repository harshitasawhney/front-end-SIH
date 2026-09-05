import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/authContext';
import Navbar from './components/layout/navbar';

// Auth Pages
import Login from './pages/auth/login';
import Register from './pages/auth/register';

// Student Pages (Dev A)
import StudentDashboard from './pages/student/StudentDashboard';
import SkillAssessment from './pages/student/SkillAssessment';
import Opportunities from './pages/student/Opportunities';
import Applications from './pages/student/Applications';

// Recruiter Pages (Dev B)
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import PostOpportunity from './pages/recruiter/PostOpportunity';
import CandidatePipeline from './pages/recruiter/CandidatePipeline';

// Institution Pages (Dev B)
import InstitutionDashboard from './pages/institution/InstitutionDashboard';
import StudentDirectory from './pages/institution/StudentDirectory';

// Academic Page (Dev B - Stretch)
function AcademicDashboard() {
  return (
    <div className="p-8 bg-gray-900 border border-gray-800 rounded-2xl text-center">
      <h2 className="text-2xl font-bold text-white mb-2">Academic Professional Workspace</h2>
      <p className="text-sm text-gray-400">Mentorship & Research pipeline management.</p>
    </div>
  );
}

function MainRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#0B0F17] text-gray-100 flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={user.role === 'student' ? '/student/dashboard' : `/${user.role}`} />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={user.role === 'student' ? '/student/dashboard' : `/${user.role}`} />} />

          {/* Student Portal (Dev A) */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/assessment" element={<SkillAssessment />} />
          <Route path="/student/opportunities" element={<Opportunities />} />
          <Route path="/student/applications" element={<Applications />} />

          {/* Recruiter Portal (Dev B) */}
          <Route path="/recruiter" element={<RecruiterDashboard />} />
          <Route path="/recruiter/post" element={<PostOpportunity />} />
          <Route path="/recruiter/pipeline" element={<CandidatePipeline />} />

          {/* Institution Portal (Dev B) */}
          <Route path="/institution" element={<InstitutionDashboard />} />
          <Route path="/institution/students" element={<StudentDirectory />} />

          {/* Academic Portal (Dev B) */}
          <Route path="/academic" element={<AcademicDashboard />} />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <MainRoutes />
      </Router>
    </AuthProvider>
  );
}