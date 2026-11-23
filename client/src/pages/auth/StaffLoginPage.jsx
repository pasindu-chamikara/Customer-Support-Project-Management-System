import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Briefcase, Lock, Mail, ArrowRight, AlertCircle, Shield } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore.js';
import { companyConfig } from '../../config/companyConfig.js';

export function StaffLoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLocalError('');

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
    }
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
          Authorized engineering, design, management, and operations personnel only.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-sm space-y-6">
          {(localError || error) && (
            <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-800/80 flex items-start gap-2.5 text-xs text-red-200">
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
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500 placeholder:text-slate-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all shadow-md shadow-brand-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Staff Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-3 text-center text-xs text-slate-400">
            <div>
              <span>Looking for the client collaboration portal? </span>
              <Link to="/client/login" className="text-cyan-400 hover:underline font-medium">
                Client Login →
              </Link>
            </div>
            <div className="text-[11px] text-slate-500">
              Staff accounts are provisioned via administrative invitation. Public registration does not create staff credentials.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
