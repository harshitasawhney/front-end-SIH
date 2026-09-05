import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import GlitterWrap from '../../components/ui/GlitterWrap';
import { 
  GraduationCap, 
  Briefcase, 
  Building2, 
  BookOpen, 
  ChevronDown, 
  ShieldCheck,
  Mail,
  Lock,
  CheckCircle2
} from 'lucide-react';
import ForgotPassword from './ForgotPassword';

export default function AuthModule() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [activeTab, setActiveTab] = useState('login');
  const [selectedRole, setSelectedRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [showForgot, setShowForgot] = useState(false);

  const portals = [
    {
      id: 'student',
      title: 'Student Portal',
      subtitle: 'Skill Profiling, Gap Analysis & Verified Jobs',
      icon: GraduationCap,
    },
    {
      id: 'recruiter',
      title: 'Recruiter Portal',
      subtitle: 'Candidate Discovery & Rule-based Match %',
      icon: Briefcase,
    },
    {
      id: 'institution',
      title: 'Institution Portal',
      subtitle: 'Placement Readiness & Skill Trend Dashboards',
      icon: Building2,
    },
    {
      id: 'academic',
      title: 'Academic Portal',
      subtitle: 'Mentorship Workspace & Research Assistantships',
      icon: BookOpen,
    }
  ];

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'login') {
      login(email || `${selectedRole}@skillbridge.edu`, password, selectedRole);
    } else {
      register({
        name: name || 'Demo User',
        dob: dob || '2004-01-01',
        email: email || `${selectedRole}@skillbridge.edu`,
        role: selectedRole
      });
    }

    if (selectedRole === 'student') navigate('/student');
    else if (selectedRole === 'recruiter') navigate('/recruiter');
    else if (selectedRole === 'institution') navigate('/institution');
    else navigate('/academic');
  };

  const scrollToAuth = () => {
    document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-white bg-[#0B0F17] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      <GlitterWrap />

      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="font-arcade text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-widest text-white uppercase leading-none drop-shadow-[0_0_40px_rgba(168,85,247,0.6)]">
          SKILLBRIDGE
        </h1>

        <p className="text-xs sm:text-sm md:text-base font-medium tracking-[0.35em] text-purple-200/90 uppercase mt-8 max-w-2xl">
          your one-stop academia – industry portal
        </p>

        <div 
          onClick={scrollToAuth}
          className="absolute bottom-10 flex flex-col items-center gap-3 cursor-pointer text-gray-400 hover:text-purple-300 transition group"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] font-semibold opacity-70 group-hover:opacity-100">
            Scroll to Enter Portals
          </span>
          <ChevronDown className="w-6 h-6 animate-bounce text-purple-400" />
        </div>
      </section>

      {/* Portals & Auth Section */}
      <section id="auth-section" className="relative z-20 min-h-screen flex flex-col justify-center items-center py-24 px-4">
        <div className="max-w-5xl w-full">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Select Your Gateway
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-lg mx-auto">
              Choose your role below to access verified skill passports, hiring pipelines, and analytics.
            </p>
          </div>

          {/* 4 Interactive Portal Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {portals.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedRole === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedRole(p.id)}
                  style={{
                    backgroundColor: isSelected ? 'rgba(46, 16, 101, 0.7)' : 'rgba(17, 24, 39, 0.75)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                  }}
                  className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 text-left relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-purple-500 shadow-[0_0_30px_rgba(139,92,246,0.4)] scale-105 ring-2 ring-purple-500'
                      : 'border-gray-800 hover:border-purple-700/60 hover:scale-[1.02]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${isSelected ? 'bg-purple-600 text-white' : 'bg-gray-800/80 text-purple-300'}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{p.subtitle}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-800/60">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-purple-300' : 'text-gray-500'}`}>
                      {isSelected ? 'Selected' : 'Click to Select'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Auth Card */}
          <div 
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
            className="border border-gray-800 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-purple-950/60 max-w-lg mx-auto"
          >
            <div className="flex bg-gray-900/90 p-1.5 rounded-xl border border-gray-800 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition ${
                  activeTab === 'login' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition ${
                  activeTab === 'register' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {activeTab === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ishan Sharma"
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={`${selectedRole}@skillbridge.edu`}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgot(true)}
                    className="text-xs text-purple-400 hover:text-purple-300"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3.5 px-6 rounded-xl transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 text-sm uppercase tracking-wider cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {activeTab === 'login' ? `Enter ${selectedRole} Portal` : `Register as ${selectedRole}`}
                </button>
              </div>
            </form>

            <p className="text-[11px] text-gray-400 text-center mt-6">
              Account & Access Management (AMS) • Verified Identity Gate
            </p>
          </div>

        </div>
      </section>

      {showForgot && <ForgotPassword onClose={() => setShowForgot(false)} />}
    </div>
  );
}