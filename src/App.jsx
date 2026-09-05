import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import AuthModule from './pages/auth/AuthModule';

// Inline placeholders so we NEVER touch other folders
const StudentPlaceholder = () => (
  <div className="p-8 text-center text-white">
    <h1 className="text-3xl font-bold mb-2">🎓 Student Portal</h1>
    <p className="text-gray-400 mb-4">Under development by Dev B</p>
    <Link to="/" className="text-purple-400 hover:underline">← Back to Gateway</Link>
  </div>
);

const RecruiterPlaceholder = () => (
  <div className="p-8 text-center text-white">
    <h1 className="text-3xl font-bold mb-2">💼 Recruiter Portal</h1>
    <p className="text-gray-400 mb-4">Under development</p>
    <Link to="/" className="text-purple-400 hover:underline">← Back to Gateway</Link>
  </div>
);

const InstitutionPlaceholder = () => (
  <div className="p-8 text-center text-white">
    <h1 className="text-3xl font-bold mb-2">🏫 Institution Portal</h1>
    <p className="text-gray-400 mb-4">Under development</p>
    <Link to="/" className="text-purple-400 hover:underline">← Back to Gateway</Link>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0B0F17] text-gray-100 font-sans selection:bg-purple-500 selection:text-white">
          <Routes>
            <Route path="/" element={<AuthModule />} />
            <Route path="/student/*" element={<StudentPlaceholder />} />
            <Route path="/recruiter/*" element={<RecruiterPlaceholder />} />
            <Route path="/institution/*" element={<InstitutionPlaceholder />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}