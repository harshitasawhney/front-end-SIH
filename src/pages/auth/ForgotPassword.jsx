import React, { useState } from 'react';
import { Mail, CheckCircle2, X, KeyRound } from 'lucide-react';

export default function ForgotPassword({ onClose }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white p-1">
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="p-3 bg-purple-950 border border-purple-800/50 rounded-xl inline-block text-purple-400 mb-3">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Reset Password</h3>
            <p className="text-xs text-gray-400 mb-5">
              Enter your registered email to receive recovery instructions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@skillbridge.edu"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 rounded-xl transition text-sm"
              >
                Send Reset Link
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">Reset Link Sent</h3>
            <p className="text-xs text-gray-400 mb-6">
              Recovery link dispatched to <span className="text-purple-400">{email}</span>.
            </p>
            <button
              onClick={onClose}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2.5 rounded-xl text-sm"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}