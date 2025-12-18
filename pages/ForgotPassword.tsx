import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate email sending delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0b] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="text-white dark:text-black" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              BRAINLESS<span className="text-emerald-600 dark:text-emerald-400">VUL</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400">Unified Cybersecurity Platform</p>
          </div>

          {/* Success Message */}
          <div className="bg-white dark:bg-[#111112] rounded-2xl border border-slate-200 dark:border-[#1a1a1b] p-8 shadow-lg text-center">
            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-white dark:text-black" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Check Your Email</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
              If you don't see the email in your inbox, check your spam folder.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl"
            >
              <ArrowLeft size={18} />
              Back to Sign In
            </Link>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © 2024 BrainlessVul. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0b] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="text-white dark:text-black" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            BRAINLESS<span className="text-emerald-600 dark:text-emerald-400">VUL</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Unified Cybersecurity Platform</p>
        </div>

        {/* Forgot Password Form */}
        <div className="bg-white dark:bg-[#111112] rounded-2xl border border-slate-200 dark:border-[#1a1a1b] p-8 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <ArrowLeft
              size={20}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
              onClick={() => window.history.back()}
            />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Reset Password</h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@brainlessvul.security"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-[#0a0a0b] border border-slate-200 dark:border-[#1a1a1b] rounded-lg text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Remember your password?{' '}
              <Link
                to="/login"
                className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © 2024 BrainlessVul. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;