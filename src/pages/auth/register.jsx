import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { GraduationCap, Briefcase, Building2, BookOpen, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, ShieldAlert, KeyRound } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');

  const roles = [
    {
      id: 'student',
      title: 'Student',
      description: 'Assess skills, discover internships, jobs, and build a verified digital portfolio.',
      icon: GraduationCap,
      badge: 'Instant Access'
    },
    {
      id: 'recruiter',
      title: 'Recruiter / Industry',
      description: 'Post opportunities, discover verified candidates with rule-based match scores.',
      icon: Briefcase,
      badge: 'Requires Domain Verification'
    },
    {
      id: 'institution',
      title: 'Institution / College',
      description: 'Track student placement readiness, departmental metrics, and curriculum gaps.',
      icon: Building2,
      badge: 'Requires Official Domain'
    },
    {
      id: 'academic',
      title: 'Academic Professional',
      description: 'Post mentorship & research assistantships and run joint workshops.',
      icon: BookOpen,
      badge: 'Pending College Confirmation'
    },
  ];

  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.dob || !formData.email || !formData.password) {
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

  const handleStep2Submit = () => {
    if (!formData.role) {
      setError('Please select a role to proceed.');
      return;
    }
    setError('');
    setStep(3); // Go to Email Verification (Section 4.3 mandatory rule)
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto-focus next input
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleFinalVerification = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 4) {
      setError('Please enter the 4-digit verification code sent to your email.');
      return;
    }
    // Complete registration
    register(formData);

    // Provide role-specific transition
    alert(`Account created successfully as ${formData.role.toUpperCase()}!`);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
        
        {/* Step Indicator Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-brand-950 border border-brand-800/60 text-brand-300 text-xs px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Step {step} of 3: {
              step === 1 ? 'Basic Information' : step === 2 ? 'Role Selection' : 'Email & Identity Verification'
            }
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {step === 1 && 'Create Your SkillBridge Account'}
            {step === 2 && 'What Best Describes You?'}
            {step === 3 && 'Verify Your Identity'}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {step === 1 && 'Enter your basic details to set up your account.'}
            {step === 2 && 'Select your role on the platform. Selected card gets a purple highlight.'}
            {step === 3 && `We sent a 4-digit verification code to ${formData.email || 'your email'}.`}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-950/50 border border-red-800/60 rounded-xl text-red-300 text-xs text-center">
            {error}
          </div>
        )}

        {/* STEP 1: Basic Info with DOB */}
        {step === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
                  Date of Birth
                </label>
                <input
                  type="date"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
                />
              </div>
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
                placeholder="e.g. name@college.edu or work@company.com"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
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
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500"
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

        {/* STEP 2: 4 Purple Cards */}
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
                    <p className="text-xs text-gray-400 leading-relaxed mb-3">{r.description}</p>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-gray-900 border border-gray-800 text-gray-400">
                      {r.badge}
                    </span>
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
                onClick={handleStep2Submit}
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-brand-600/30 flex items-center gap-2"
              >
                Proceed to Verification <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Mandatory Email Verification + KYC Notice */}
        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="p-4 bg-brand-950/40 border border-brand-800/40 rounded-2xl inline-block mb-2">
              <KeyRound className="w-8 h-8 text-brand-400 mx-auto" />
            </div>

            <p className="text-sm text-gray-300">
              Enter the 4-digit code sent to <span className="text-brand-400 font-semibold">{formData.email}</span>
            </p>

            {/* OTP Input Boxes */}
            <div className="flex justify-center gap-3 my-4">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-12 h-12 text-center text-xl font-bold bg-gray-950 border border-gray-800 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl text-white outline-none"
                />
              ))}
            </div>

            {/* Role-Specific Security Warning Notice (Section 4.3 & 9.3) */}
            {formData.role !== 'student' && (
              <div className="p-4 bg-amber-950/30 border border-amber-800/50 rounded-xl text-left flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-200">
                  <p className="font-semibold text-amber-300 mb-0.5">Verification Gate (Anti-Fraud)</p>
                  As a <span className="capitalize font-bold text-white">{formData.role}</span>, your account will be created with an <span className="font-bold">Unverified</span> status until official domain/admin verification is completed.
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-gray-400 hover:text-white text-sm font-medium flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Change Role
              </button>
              <button
                type="button"
                onClick={handleFinalVerification}
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-brand-600/30 flex items-center gap-2"
              >
                Verify & Enter Portal <CheckCircle2 className="w-4 h-4" />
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