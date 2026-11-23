import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function HowItWorksPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
          Engagement Model
        </span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          How Pixzora Works
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          From initial architecture to continuous SLA-backed maintenance, our delivery process is structured for complete transparency.
        </p>
      </div>

      <div className="space-y-8">
        {companyConfig.howItWorksSteps.map((step) => (
          <div
            key={step.step}
            className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="text-4xl font-extrabold text-cyan-400/40 font-mono shrink-0 w-16">
              {step.step}
            </div>
            <div className="space-y-2 flex-1">
              <h3 className="text-xl font-bold text-white">{step.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-8">
        <Link
          to="/client/register"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-all"
        >
          <span>Create Client Account</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
