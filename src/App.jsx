import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/authContext';

import AuthModule from './pages/auth/AuthModule';
import StudentModule from './pages/student/StudentModule';
import RecruiterModule from './pages/recruiter/RecruiterModule';
import InstitutionModule from './pages/institution/InstitutionModule';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0B0F17] text-gray-100 font-sans selection:bg-purple-500 selection:text-white">
          <Routes>
            <Route path="/" element={<AuthModule />} />
            <Route path="/student/*" element={<StudentModule />} />
            <Route path="/recruiter/*" element={<RecruiterModule />} />
            <Route path="/institution/*" element={<InstitutionModule />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}