import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Users,
  Code2,
  Lock,
  BarChart3,
  Terminal,
  FileCheck2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function PublicHomePage() {
  return (
    <div className="space-y-24 pb-20">
      {/* SECTION 1: Professional Hero Section with Pixzora Labs Branding */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-28 md:pb-32 bg-radial-gradient">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-600/20 via-brand-600/20 to-indigo-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-cyan-400 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Enterprise Software Engineering & Client Collaboration</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-5xl mx-auto">
            {companyConfig.headline}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {companyConfig.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/client/register"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
            >
              <span>Get Client Portal Access</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/platform"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Explore The Platform</span>
            </Link>
          </div>

          {/* Dual Audience Quick Access Banner */}
          <div className="pt-10 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-900/40 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan-950/70 border border-cyan-800 text-cyan-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-100">Client Portal</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Inspect project deliverables, sprint health, and approve milestones.
                </p>
                <Link
                  to="/client/login"
                  className="text-xs font-semibold text-cyan-400 hover:underline mt-2 inline-block"
                >
                  Client Sign In →
                </Link>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-brand-300">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-100">Staff Workspace</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  ClickUp-inspired dual-sidebar work engine for engineering and support.
                </p>
                <Link
                  to="/staff/login"
                  className="text-xs font-semibold text-brand-400 hover:underline mt-2 inline-block"
                >
                  Staff Sign In →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Company Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Company Introduction
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Built to eliminate the disconnect between engineering teams and business stakeholders.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {companyConfig.description}
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
                <Shield className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Formal Governance</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Guaranteed ticket review gates and audited sign-offs.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
                <Terminal className="w-6 h-6 text-brand-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Senior Delivery</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Modular monolith architecture and tested full-stack code.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
                <Zap className="w-6 h-6 text-amber-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Real-Time Clarity</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Multi-view workspace updates synchronized with client portals.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800">
                <Lock className="w-6 h-6 text-emerald-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Complete Isolation</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Internal notes stay private; customers see approved work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4: About Pixzora Labs, Vision & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            About Pixzora Labs
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Our Vision & Mission
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950 border border-slate-800 relative">
            <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-800/80 flex items-center justify-center text-cyan-400 mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {companyConfig.vision}
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950 border border-slate-800 relative">
            <div className="w-12 h-12 rounded-xl bg-brand-950 border border-brand-800/80 flex items-center justify-center text-brand-400 mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {companyConfig.mission}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Services Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Capabilities
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Full-Spectrum Engineering Services
          </h2>
          <p className="text-sm text-slate-400">
            Enterprise software solutions tailored to ambitious product roadmaps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyConfig.services.map((svc) => (
            <div
              key={svc.id}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-cyan-800/60 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-400">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
                <div className="pt-2 border-t border-slate-800/60 space-y-1.5">
                  {svc.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-6">
                <Link
                  to="/services"
                  className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Pixzora Platform Feature Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            The Pixzora Platform
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Designed for Speed, Visibility & Rigor
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {companyConfig.platformFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-slate-900/30 border border-slate-800 flex gap-5 items-start"
            >
              <div className="p-3 rounded-xl bg-slate-800 text-cyan-400 shrink-0">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: How the Platform Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Workflow
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            How Pixzora Works
          </h2>
          <p className="text-sm text-slate-400">
            A continuous loop of agile execution and verified stakeholder transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyConfig.howItWorksSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 relative"
            >
              <span className="text-3xl font-extrabold text-cyan-500/30 block mb-3 font-mono">
                {step.step}
              </span>
              <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8 & 9: Customer Benefits & Why Choose Pixzora Labs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            The Difference
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Why Choose Pixzora Labs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyConfig.whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 space-y-3"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-950 text-cyan-400 flex items-center justify-center font-bold text-xs">
                {idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: Contact Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-cyan-950/60 via-slate-900 to-indigo-950/40 border border-cyan-800/40 text-center space-y-6">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Ready to Accelerate Your Product Roadmap?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Partner with Pixzora Labs for enterprise software engineering, robust system architecture, and transparent deliverable tracking.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm transition-all"
            >
              Contact Our Engineering Desk
            </Link>
            <Link
              to="/client/register"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 transition-all"
            >
              Register for Client Portal
            </Link>
          </div>
          <div className="pt-4 text-xs text-slate-400">
            Direct inquiries:{' '}
            <a
              href={`mailto:${companyConfig.contact?.email}`}
              className="text-cyan-400 hover:underline font-medium"
            >
              {companyConfig.contact?.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
