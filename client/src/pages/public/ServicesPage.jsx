import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, CheckCircle2, ArrowRight } from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
          Services
        </span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          Engineering & Delivery Services
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Tailored engineering practices backed by our integrated client collaboration platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {companyConfig.services.map((svc) => (
          <div
            key={svc.id}
            className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 text-cyan-400 flex items-center justify-center">
                <Code2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-white">{svc.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{svc.desc}</p>
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Key Capabilities
                </h4>
                {svc.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                <span>Request service scope</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950/40 border border-cyan-900/40 text-center space-y-4">
        <h3 className="text-xl font-bold text-white">Need a Custom Engineering Scope?</h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          We configure bespoke teams, custom SLA guarantees, and dedicated workspace instances for modern engineering projects.
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-colors"
          >
            Contact Engineering Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
