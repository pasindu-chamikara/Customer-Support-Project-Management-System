import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layers, Clock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function ClientPendingApprovalPage() {
  const location = useLocation();
  const registeredEmail = location.state?.email || 'your registered email';
  const companyName = location.state?.companyName || '';

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-brand-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            {companyConfig.name}
          </span>
        </Link>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg px-4 sm:px-0">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-950/70 border border-amber-800/80 text-amber-400 flex items-center justify-center mx-auto shadow-inner">
            <Clock className="w-8 h-8 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Registration Under Review
            </h2>
            <p className="text-sm text-slate-300">
              Thank you for registering {companyName ? `on behalf of ${companyName}` : 'for the Client Portal'}.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-left space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <div>
                <span className="font-semibold text-white">Administrator Verification Required: </span>
                To maintain enterprise data isolation and project security, new client accounts remain in a pending status until an authorized administrator verifies the organization.
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <div>
                <span className="font-semibold text-white">Notification: </span>
                Once approved, you will be able to log in with <span className="text-cyan-300 font-mono">{registeredEmail}</span>.
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/client/login"
              className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-all"
            >
              Back to Client Login
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <span>Visit Website Home</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-800/60 text-[11px] text-slate-500">
            Need urgent access or have questions? Contact our desk at{' '}
            <a
              href={`mailto:${companyConfig.contact?.supportEmail}`}
              className="text-cyan-400 hover:underline"
            >
              {companyConfig.contact?.supportEmail}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
