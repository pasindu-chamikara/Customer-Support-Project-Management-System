import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Briefcase, Lock, Mail, ArrowRight, AlertCircle, Users, Check, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore.js';
import { companyConfig } from '../../config/companyConfig.js';

export function StaffLoginPage() {
  const navigate = useNavigate();
  const { login, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLocalError('');
    setIsSubmitting(true);

    try {
      const user = await login({ email, password, portal: 'staff' });
      // Role-based redirection rule
      if (['SUPER_ADMIN', 'ADMIN'].includes(user.globalRole)) {
        navigate('/staff/dashboard');
      } else if (user.globalRole === 'PROJECT_MANAGER') {
        navigate('/staff/projects');
      } else if (['DEVELOPER', 'DESIGNER', 'QA_ENGINEER'].includes(user.globalRole)) {
        navigate('/staff/my-tasks');
      } else {
        navigate('/staff/dashboard');
      }
    } catch (err) {
      setLocalError(err.message || 'Login failed. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const autofill = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setLocalError('');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-brand-500 selection:text-white">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-500/25">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            {companyConfig.name}
          </span>
        </Link>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-950/80 border border-brand-800 text-xs font-semibold text-brand-300">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Internal Staff Portal</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Staff Authentication
        </h2>
        <p className="text-xs text-slate-400">
          Authorized engineering, design, management, QA, and operations personnel only.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        {/* Portal Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-4 text-xs font-semibold text-center">
          <button
            type="button"
            className="py-2 rounded-lg bg-brand-600 text-white shadow-sm transition"
          >
            Staff Workspace
          </button>
          <Link
            to="/client/login"
            className="py-2 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>Client Portal</span>
          </Link>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-sm space-y-6">
          {(localError || error) && (
            <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-800/80 flex items-start gap-2.5 text-xs text-red-200 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
              <span>{localError || error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Staff Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@internal.pixzora.com"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 placeholder:text-slate-600"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-medium text-slate-300">
                  Password
                </label>
                <Link
                  to="/staff/forgot-password"
                  className="text-xs text-brand-400 hover:text-brand-300 font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 placeholder:text-slate-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all shadow-md shadow-brand-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Staff Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Quick Demo Staff Logins</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-left">
              <button
                type="button"
                onClick={() => autofill('admin@pixzora.com', 'Admin123!')}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 hover:bg-slate-800/50 transition cursor-pointer text-xs"
              >
                <div className="font-semibold text-white">Super Admin</div>
                <div className="text-[11px] text-slate-400 font-mono">admin@pixzora.com</div>
              </button>
              <button
                type="button"
                onClick={() => autofill('dev@pixzora.com', 'Admin123!')}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 hover:bg-slate-800/50 transition cursor-pointer text-xs"
              >
                <div className="font-semibold text-white">Developer</div>
                <div className="text-[11px] text-slate-400 font-mono">dev@pixzora.com</div>
              </button>
            </div>
          </div>

          <div className="pt-2 text-center text-xs text-slate-400 space-y-1">
            <div className="text-[11px] text-slate-500">
              Staff accounts are created exclusively by Administrators. Self-registration is disabled.
            </div>
            <div>
              <span>Client partner? </span>
              <Link to="/client/login" className="text-cyan-400 hover:underline font-medium">
                Client Portal Login →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
