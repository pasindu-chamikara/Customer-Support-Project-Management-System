import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Briefcase, Users, Lock, Mail, ArrowRight, AlertCircle, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';
import { companyConfig } from '../config/companyConfig.js';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, error } = useAuthStore();
  const [portal, setPortal] = useState('staff'); // 'staff' | 'client'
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
      const user = await login({ email, password, portal });
      if (user.userType === 'CUSTOMER') {
        if (user.status === 'PENDING') {
          navigate('/client/pending-approval');
        } else {
          navigate('/client/dashboard');
        }
      } else {
        if (['SUPER_ADMIN', 'ADMIN'].includes(user.globalRole)) {
          navigate('/staff/dashboard');
        } else if (user.globalRole === 'PROJECT_MANAGER') {
          navigate('/staff/projects');
        } else {
          navigate('/staff/dashboard');
        }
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

  const autofill = (demoEmail, demoPassword, targetPortal) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setPortal(targetPortal);
    setLocalError('');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-brand-500 selection:text-white">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-cyan-600 flex items-center justify-center shadow-lg">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            {companyConfig.name}
          </span>
        </Link>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Sign In to Pixzora
        </h2>
        <p className="text-xs text-slate-400">
          Select your portal to access your workspace or client deliverables.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        {/* Portal Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-4 text-xs font-semibold text-center">
          <button
            type="button"
            onClick={() => { setPortal('staff'); setLocalError(''); }}
            className={`py-2 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer ${
              portal === 'staff'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Staff Workspace</span>
          </button>
          <button
            type="button"
            onClick={() => { setPortal('client'); setLocalError(''); }}
            className={`py-2 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer ${
              portal === 'client'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Client Portal</span>
          </button>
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
                {portal === 'staff' ? 'Staff Email Address' : 'Work Email Address'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={portal === 'staff' ? 'name@internal.pixzora.com' : 'name@company.com'}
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
                  to={portal === 'staff' ? '/staff/forgot-password' : '/client/forgot-password'}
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
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                portal === 'staff'
                  ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-brand-600/30'
                  : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-400/20'
              }`}
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{portal === 'staff' ? 'Sign In to Staff Workspace' : 'Sign In to Client Portal'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Autofill */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>One-Click Demo Credentials</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-left">
              <button
                type="button"
                onClick={() => autofill('admin@pixzora.com', 'Admin123!', 'staff')}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/50 hover:bg-slate-800/50 transition cursor-pointer text-xs"
              >
                <div className="font-semibold text-white">Admin Staff</div>
                <div className="text-[11px] text-slate-400 font-mono">admin@pixzora.com</div>
              </button>
              <button
                type="button"
                onClick={() => autofill('client@pixzora.com', 'Client123!', 'client')}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/50 transition cursor-pointer text-xs"
              >
                <div className="font-semibold text-white">Client Partner</div>
                <div className="text-[11px] text-slate-400 font-mono">client@pixzora.com</div>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80 text-center text-xs text-slate-400">
            <span>New client? </span>
            <Link to="/client/register" className="text-cyan-400 hover:underline font-semibold">
              Register for Client Portal Access →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
