import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import GlitterWrap from '../components/ui/GlitterWrap';
import LiquidGlassButton from '../components/ui/LiquidGlassButton';
import { 
  GraduationCap, 
  Briefcase, 
  Building2, 
  BookOpen, 
  ChevronDown, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  CheckCircle2
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [activeTab, setActiveTab] = useState('login');
  const [selectedRole, setSelectedRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');

  const portals = [
    {
      id: 'student',
      title: 'Student Portal',
      subtitle: 'Skill Profiling, Gap Analysis & Verified Jobs',
      icon: GraduationCap,
      accent: '#8B5CF6'
    },
    {
      id: 'recruiter',
      title: 'Recruiter Portal',
      subtitle: 'Candidate Discovery & Rule-based Match %',
      icon: Briefcase,
      accent: '#A78BFA'
    },
    {
      id: 'institution',
      title: 'Institution Portal',
      subtitle: 'Placement Readiness & Skill Trend Dashboards',
      icon: Building2,
      accent: '#C4B5FD'
    },
    {
      id: 'academic',
      title: 'Academic Portal',
      subtitle: 'Mentorship Workspace & Research Assistantships',
      icon: BookOpen,
      accent: '#DDD6FE'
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

    if (selectedRole === 'student') navigate('/student/dashboard');
    else if (selectedRole === 'recruiter') navigate('/recruiter');
    else if (selectedRole === 'institution') navigate('/institution');
    else navigate('/academic');
  };

  const scrollToAuth = () => {
    document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-white bg-[#0B0F17] overflow-x-hidden selection:bg-purple-500 selection:text-white">
      {/* 3D Animated Background */}
      <GlitterWrap />

      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex flex-col justify-center items-center text-center px-4 py-16">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-950/80 border border-purple-800/70 text-purple-300 text-xs px-4 py-2 rounded-full mb-8 backdrop-blur-md shadow-lg shadow-purple-950/40">
          <Sparkles className="w-4 h-4 text-purple-400" />
          SIH Problem 044 • Academia-Industry Collaboration Platform
        </div>

        {/* Big Bold White Title */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white uppercase mb-4 drop-shadow-[0_10px_30px_rgba(139,92,246,0.3)]">
          SKILLBRIDGE
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base font-light tracking-[0.3em] text-gray-300 uppercase max-w-2xl mb-12">
          your one-stop academia – industry portal
        </p>

        {/* Hero Glass CTA */}
        <div className="mb-16">
          <LiquidGlassButton
            label="EXPLORE PORTALS"
            onClick={scrollToAuth}
            padding="16px 44px"
            rounded={50}
            fill="#8B5CF6"
            strokeWidth={3}
            icon={<ArrowRight className="w-5 h-5 text-purple-200" />}
          />
        </div>

        {/* Scroll Indicator */}
        <div 
          onClick={scrollToAuth}
          className="cursor-pointer flex flex-col items-center gap-2 text-gray-400 hover:text-white transition group"
        >
          <span className="text-xs uppercase tracking-widest font-semibold opacity-70 group-hover:opacity-100">
            Scroll to Enter
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce text-purple-400" />
        </div>
      </section>

      {/* Auth & 4 Portals Section */}
      <section id="auth-section" className="relative z-20 min-h-screen flex flex-col justify-center items-center py-20 px-4">
        <div className="max-w-5xl w-full">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Select Your Gateway
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-lg mx-auto">
              Choose your role below to access verified skill passports, hiring pipelines, and analytics.
            </p>
          </div>

          {/* 4 INTERACTIVE ROLE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {portals.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedRole === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedRole(p.id)}
                  style={{
                    backgroundColor: isSelected ? 'rgba(46, 16, 101, 0.65)' : 'rgba(17, 24, 39, 0.75)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                  }}
                  className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 text-left relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-purple-500 shadow-[0_0_30px_rgba(139,92,246,0.35)] scale-105'
                      : 'border-gray-800 hover:border-purple-700/60 hover:scale-[1.02]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${isSelected ? 'bg-purple-600 text-white' : 'bg-gray-800/80 text-purple-300'}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="w-5 h-5 text-purple-400" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{p.subtitle}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-800/60 flex items-center justify-between">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-purple-300' : 'text-gray-500'}`}>
                      {isSelected ? 'Active Role' : 'Click to Select'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* AUTHENTICATION BOX */}
          <div 
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
            className="border border-gray-800 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-purple-950/60 max-w-lg mx-auto"
          >
            {/* Login / Register Toggle */}
            <div className="flex bg-gray-900/90 p-1.5 rounded-xl border border-gray-800 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition ${
                  activeTab === 'login'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition ${
                  activeTab === 'register'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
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
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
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

              {/* Submit Button */}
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
    </div>
  );
}