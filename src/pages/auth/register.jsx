import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { GraduationCap, Briefcase, Building2, BookOpen, Sparkles, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    organization: '',
  });
  const [error, setError] = useState('');

  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'Assess skills, discover internships, jobs, and build a verified portfolio.',
      icon: GraduationCap,
    },
    {
      id: 'recruiter',
      title: 'Recruiter / Industry',
      description: 'Post opportunities, discover verified candidates with rule-based match scores.',
      icon: Briefcase,
    },
    {
      id: 'institution',
      title: 'Institution / College',
      description: 'Track student placement readiness, skill trends, and departmental metrics.',
      icon: Building2,
    },
    {
      id: 'academic',
      title: 'Academic Professional',
      description: 'Post mentorship & research openings and collaborate on live projects.',
      icon: BookOpen,
    },
  ];

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleRoleSelect = (roleId) => {
    setFormData((prev) => ({ ...prev, role: roleId }));
  };

  const handleSubmit = () => {
    if (!formData.role) {
      setError('Please select your role to proceed.');
      return;
    }
    register(formData);
    // Direct redirect to their respective portal
    if (formData.role === 'student') navigate('/student/assessment');
    else if (formData.role === 'recruiter') navigate('/recruiter');
    else if (formData.role === 'institution') navigate('/institution');
    else navigate('/academic');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-brand-950 border border-brand-800/60 text-brand-300 text-xs px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Step {step} of 2
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {step === 1 ? 'Create Your SkillBridge Account' : 'Choose Your Role'}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {step === 1 
              ? 'Enter your credentials to get started.' 
              : 'Select how you want to participate on the platform.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-950/50 border border-red-800/60 rounded-xl text-red-300 text-xs text-center">
            {error}
          </div>
        )}

        {/* STEP 1: Basic Information */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ishan Sharma"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. ishan@college.edu or work@company.com"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-brand-600/30"
            >
              Continue to Role Selection <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: Role Selection (4 Purple Cards) */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((r) => {
                const Icon = r.icon;
                const isSelected = formData.role === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => handleRoleSelect(r.id)}
                    className={`cursor-pointer rounded-2xl p-5 border transition-all relative ${
                      isSelected
                        ? 'bg-brand-950/40 border-brand-500 shadow-xl shadow-brand-500/20 ring-2 ring-brand-500'
                        : 'bg-gray-950 border-gray-800 hover:border-gray-700 hover:bg-gray-900/60'
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-brand-400 absolute top-4 right-4" />
                    )}
                    <div className={`p-3 rounded-xl inline-block mb-3 ${isSelected ? 'bg-brand-600 text-white' : 'bg-gray-800 text-gray-300'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{r.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">{r.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-800">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-gray-400 hover:text-white text-sm font-medium flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-brand-600/30 flex items-center gap-2"
              >
                Complete Registration <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 text-center border-t border-gray-800/80 pt-4 text-xs text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold underline">
            Log in here
          </Link>
        </div>

      </div>
    </div>
  );
}