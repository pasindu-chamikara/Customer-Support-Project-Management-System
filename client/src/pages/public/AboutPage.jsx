import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Shield, Sparkles, Zap, Users, Code2, ArrowRight } from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="space-y-4 text-center">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
          About Us
        </span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          About {companyConfig.name}
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {companyConfig.tagline}
        </p>
      </div>

      {/* Overview Block */}
      <div className="p-8 sm:p-10 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-6">
        <h2 className="text-2xl font-bold text-white">Who We Are</h2>
        <p className="text-slate-300 text-sm leading-relaxed">
          {companyConfig.description}
        </p>
        <p className="text-slate-400 text-sm leading-relaxed">
          We combine a senior software engineering culture with our proprietary Pixzora work management platform, establishing an environment where progress is measurable, source code is rigorously verified, and customer collaboration is a first-class citizen.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-slate-900/60 border border-cyan-900/40 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-cyan-950 text-cyan-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">Our Vision</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{companyConfig.vision}</p>
        </div>

        <div className="p-8 rounded-2xl bg-slate-900/60 border border-brand-900/40 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-brand-950 text-brand-400 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">Our Mission</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{companyConfig.mission}</p>
        </div>
      </div>

      {/* Operating Principles */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Engineering Principles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800 space-y-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <h4 className="text-base font-semibold text-slate-100">Modular Monolith</h4>
            <p className="text-xs text-slate-400">
              Clear domain boundaries without the operational overhead of microservices.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800 space-y-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            <h4 className="text-base font-semibold text-slate-100">Zero Unverified Data</h4>
            <p className="text-xs text-slate-400">
              Strict schemas, comprehensive automated test suites, and audit trails.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800 space-y-2">
            <Users className="w-5 h-5 text-brand-400" />
            <h4 className="text-base font-semibold text-slate-100">Shared Visibility</h4>
            <p className="text-xs text-slate-400">
              Dedicated client portals providing direct progress tracking and sign-off governance.
            </p>
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="text-center pt-8">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition-all"
        >
          <span>Get in Touch with Our Team</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
