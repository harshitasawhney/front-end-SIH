import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { Sparkles, LogOut, Shield } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getLinks = () => {
    if (!user) return [];
    switch (user.role) {
      case 'student':
        return [
          { name: 'Dashboard', path: '/student/dashboard' },
          { name: 'Skill Assessment', path: '/student/assessment' },
          { name: 'Opportunities', path: '/student/opportunities' },
          { name: 'My Applications', path: '/student/applications' },
        ];
      case 'recruiter':
        return [
          { name: 'Overview', path: '/recruiter' },
          { name: 'Post Opportunity', path: '/recruiter/post' },
          { name: 'Candidate Pipeline', path: '/recruiter/pipeline' },
        ];
      case 'institution':
        return [
          { name: 'Placement Analytics', path: '/institution' },
          { name: 'Student Directory', path: '/institution/students' },
        ];
      case 'academic':
        return [
          { name: 'Mentorship Workspace', path: '/academic' },
        ];
      default:
        return [];
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#111827]/90 backdrop-blur-md border-b border-gray-800 px-6 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to={isAuthenticated ? (user.role === 'student' ? '/student/dashboard' : `/${user.role}`) : '/login'} className="flex items-center gap-2.5">
          <div className="bg-brand-600 p-2 rounded-xl text-white shadow-lg shadow-brand-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-gray-200 to-brand-300 bg-clip-text text-transparent">
            Skill<span className="text-brand-500">Bridge</span>
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-brand-950 border border-brand-800/60 text-brand-300 font-medium hidden sm:inline">
            SIH-044
          </span>
        </Link>

        {/* Authenticated Links for Logged In Role Only */}
        {isAuthenticated && (
          <nav className="hidden md:flex items-center gap-1 bg-gray-900/80 p-1.5 rounded-xl border border-gray-800">
            {getLinks().map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        )}

        {/* User Info & Logout or Login Button */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 border border-gray-800 rounded-xl">
                <Shield className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-xs text-gray-300 capitalize font-medium">{user.role} Portal</span>
              </div>
              <button
                onClick={handleLogout}
                title="Logout"
                className="p-2 bg-gray-900 hover:bg-red-950/60 border border-gray-800 hover:border-red-800 text-gray-400 hover:text-red-400 rounded-xl transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-xs font-semibold text-gray-300 hover:text-white">
                Log In
              </Link>
              <Link to="/register" className="px-4 py-2 text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white rounded-xl shadow-md transition">
                Register
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}