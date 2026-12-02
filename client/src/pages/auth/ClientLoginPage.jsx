import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Users, Lock, Mail, ArrowRight, AlertCircle, Briefcase, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore.js';
import { companyConfig } from '../../config/companyConfig.js';

export function ClientLoginPage() {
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
      const user = await login({ email, password, portal: 'client' });
      if (user.status === 'PENDING') {
        navigate('/client/pending-approval');
      } else {
        navigate('/client/dashboard');
      }
    } catch (err) {
      if (err.code === 'ACCOUNT_PENDING') {
        navigate('/client/pending-approval', { state: { email } });
      } else {
        setLocalError(err.message || 'Login failed. Please verify your credentials.');
      }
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
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-cyan-500 selection:text-slate-950">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-brand-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            {companyConfig.name}
          </span>
        </Link>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-xs font-semibold text-cyan-300">
          <Users className="w-3.5 h-3.5" />
          <span>Client Collaboration Portal</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Client Portal Sign In
        </h2>
        <p className="text-xs text-slate-400">
          Access your project roadmap, sprint deliverables, documents, and SLA support tickets.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        {/* Portal Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-4 text-xs font-semibold text-center">
          <button
            type="button"
            className="py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold shadow-sm transition"
          >
            Client Portal
          </button>
          <Link
            to="/staff/login"
            className="py-2 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5"
          >
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            <span>Staff Workspace</span>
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
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 placeholder:text-slate-600"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-medium text-slate-300">
                  Password
                </label>
                <Link
                  to="/client/forgot-password"
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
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
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 placeholder:text-slate-600"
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
              className="w-full py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-semibold transition-all shadow-md shadow-cyan-400/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Client Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Client Credentials */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Quick Demo Client Login</span>
            </div>
            <button
              type="button"
              onClick={() => autofill('client@pixzora.com', 'Client123!')}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/50 transition cursor-pointer text-xs text-left"
            >
              <div className="font-semibold text-white">Client Partner (Acme Innovations)</div>
              <div className="text-[11px] text-slate-400 font-mono">client@pixzora.com</div>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-col gap-2.5 text-center text-xs text-slate-400">
            <div>
              <span>New enterprise partner or client? </span>
              <Link to="/client/register" className="text-cyan-400 hover:underline font-semibold">
                Register for Portal Access →
              </Link>
            </div>
            <div>
              <span>Pixzora staff member? </span>
              <Link to="/staff/login" className="text-indigo-400 hover:underline font-medium">
                Staff Login →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
