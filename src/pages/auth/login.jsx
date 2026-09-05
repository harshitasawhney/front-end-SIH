import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { Sparkles, ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('student');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email || 'user@skillbridge.edu', selectedRole);
    
    // Redirect straight to the authenticated portal
    if (selectedRole === 'student') navigate('/student/dashboard');
    else if (selectedRole === 'recruiter') navigate('/recruiter');
    else if (selectedRole === 'institution') navigate('/institution');
    else navigate('/academic');
  };

  // Quick Demo Auto-filler for Hackathon presentation
  const setDemoAccount = (role, demoEmail) => {
    setSelectedRole(role);
    setEmail(demoEmail);
    setPassword('demo12345');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-brand-950 border border-brand-800/60 text-brand-300 text-xs px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Portal Authentication
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p className="text-sm text-gray-400 mt-1">Sign in to access your role-specific dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Portal Role
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
            >
              <option value="student">🎓 Student Portal</option>
              <option value="recruiter">💼 Recruiter / Industry Portal</option>
              <option value="institution">🏫 Institution / College Portal</option>
              <option value="academic">📚 Academic Professional Portal</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@college.edu or name@company.com"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-brand-600/30"
          >
            Log In <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* SIH Judge Demo Helper */}
        <div className="mt-6 pt-5 border-t border-gray-800 text-xs">
          <p className="text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-400" /> One-Click Demo Logins for Judges:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDemoAccount('student', 'ishan@student.edu')}
              className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 hover:border-brand-500/50 rounded-lg text-left text-gray-300 text-[11px]"
            >
              🎓 Student Demo
            </button>
            <button
              type="button"
              onClick={() => setDemoAccount('recruiter', 'sarah@nexus.tech')}
              className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 hover:border-brand-500/50 rounded-lg text-left text-gray-300 text-[11px]"
            >
              💼 Recruiter Demo
            </button>
            <button
              type="button"
              onClick={() => setDemoAccount('institution', 'dean@nit.edu')}
              className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 hover:border-brand-500/50 rounded-lg text-left text-gray-300 text-[11px]"
            >
              🏫 Institution Demo
            </button>
            <button
              type="button"
              onClick={() => setDemoAccount('academic', 'prof.ananya@iit.edu')}
              className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 hover:border-brand-500/50 rounded-lg text-left text-gray-300 text-[11px]"
            >
              📚 Academic Demo
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-gray-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-400 hover:text-brand-300 font-semibold underline">
            Register with Role
          </Link>
        </div>

      </div>
    </div>
  );
}