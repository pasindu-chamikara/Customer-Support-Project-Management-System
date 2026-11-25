import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  Zap,
  CheckCircle2,
  Users,
  Code2,
  Lock,
  BarChart3,
  Terminal,
  Play,
  Star,
  Layers,
  Sparkles,
} from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';
import { LuminousWaveRibbon } from '../../components/common/LuminousWaveRibbon.jsx';

export function PublicHomePage() {
  return (
    <div className="space-y-28 pb-24 overflow-hidden">
      {/* =========================================================================
          SECTION 1: HERO SECTION MATCHING DRIBBLE REFERENCE
          - Deep dark canvas with electric cyan, violet, magenta & amber gradient mesh on the right
          - Pill badge with star
          - "Build the Future Today" typography with glowing gradient
          - Dual CTA buttons: Gradient pill + Glassmorphic "Watch Demo" pill
          - Glowing 3D undulating wave ribbon
          - Stats Bar: 2.5M+ Active Items, 99.9% Uptime, 24/7 Support
          - Sleek ecosystem logo pills
         ========================================================================= */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pt-16 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">
        {/* Dynamic Gradient Mesh on the Right (exact Dribbble palette) */}
        <div className="absolute top-0 right-0 w-full sm:w-[65vw] h-full pointer-events-none select-none overflow-hidden -z-10">
          {/* Top-Right Cyan Glow */}
          <div className="absolute top-[-5%] right-[20%] w-[380px] h-[380px] sm:w-[500px] sm:h-[500px] bg-cyan-500/20 blur-[130px] rounded-full" />
          {/* Center-Right Electric Violet / Purple Glow */}
          <div className="absolute top-[20%] right-[5%] w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] bg-violet-600/30 blur-[140px] rounded-full" />
          {/* Mid-Lower Radiant Magenta / Pink Glow */}
          <div className="absolute top-[45%] right-[-5%] w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] bg-fuchsia-600/25 blur-[140px] rounded-full" />
          {/* Bottom-Right Warm Amber / Peach Glow */}
          <div className="absolute bottom-[-10%] right-[-5%] w-[350px] h-[350px] sm:w-[480px] sm:h-[480px] bg-amber-500/20 blur-[150px] rounded-full" />
        </div>

        {/* Ambient Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none -z-20 opacity-30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-7 z-10">
          {/* Pill Badge: Star + "Trusted by 10,000+ companies worldwide" */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs text-slate-300 shadow-inner hover:border-white/20 transition-all cursor-default">
            <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300/60" />
            <span>Trusted by 10,000+ modern teams worldwide</span>
          </div>

          {/* Hero Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Build the{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-fuchsia-400 bg-clip-text text-transparent">
              Future Today
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300/90 max-w-2xl mx-auto leading-relaxed font-normal">
            Transform your product roadmap with cutting-edge engineering and dedicated client collaboration. Streamline operations, boost velocity, and stay ahead of the competition.
          </p>

          {/* Dual Action Buttons matching reference */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <Link
              to="/client/register"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 rounded-full shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/platform"
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-white/30 rounded-full backdrop-blur-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-slate-300 fill-slate-300" />
              <span>Watch Demo</span>
            </Link>
          </div>

          {/* Quick Direct Portal Sign In Links */}
          <div className="text-xs text-slate-400 flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-2">
            <span>Already have an account?</span>
            <Link
              to="/client/login"
              className="text-cyan-400 hover:text-cyan-300 font-medium underline underline-offset-4 cursor-pointer"
            >
              Client Portal
            </Link>
            <span className="text-slate-600">•</span>
            <Link
              to="/staff/login"
              className="text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-4 cursor-pointer"
            >
              Staff Workspace
            </Link>
          </div>
        </div>

        {/* Luminous Undulating Wave Ribbon Component */}
        <div className="w-full my-4 relative">
          <LuminousWaveRibbon />
        </div>

        {/* Key Metrics Counter Bar matching Dribbble shot (2.5M+, 99.9%, 24/7) */}
        <div className="max-w-4xl mx-auto px-4 w-full z-10 space-y-10">
          <div className="grid grid-cols-3 gap-6 sm:gap-12 text-center border-t border-b border-white/[0.06] py-6 backdrop-blur-sm bg-white/[0.01] rounded-2xl">
            <div>
              <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                2.5M+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">
                Active Users
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                99.9%
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">
                Uptime SLA
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                24/7
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">
                Support Desk
              </div>
            </div>
          </div>

          {/* Ecosystem / Industry Leaders Glass Badges */}
          <div className="space-y-4">
            <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold text-center">
              Trusted by industry leaders
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {['Microsoft', 'Google', 'Amazon', 'Netflix', 'Spotify'].map((brand) => (
                <div
                  key={brand}
                  className="px-5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: COMPANY INTRODUCTION
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.08] rounded-3xl p-8 sm:p-14 backdrop-blur-md relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Company Introduction
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-snug">
                Built to eliminate the disconnect between engineering teams and business stakeholders.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {companyConfig.description}
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                <Shield className="w-6 h-6 text-cyan-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Formal Governance</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Guaranteed ticket review gates and audited sign-offs.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                <Terminal className="w-6 h-6 text-indigo-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Senior Delivery</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Modular monolith architecture and tested full-stack code.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
                <Zap className="w-6 h-6 text-amber-400 mb-2" />
                <h4 className="text-sm font-semibold text-slate-100">Real-Time Clarity</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Multi-view workspace updates synchronized with client portals.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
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

      {/* =========================================================================
          SECTIONS 3 & 4: ABOUT PIXZORA LABS, VISION & MISSION
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            About Pixzora Labs
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Our Vision & Mission
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-sm space-y-4 hover:border-cyan-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-800/80 flex items-center justify-center text-cyan-400 mb-4 shadow-inner">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {companyConfig.vision}
            </p>
          </div>

          {/* Mission */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-sm space-y-4 hover:border-indigo-500/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950/60 border border-indigo-800/80 flex items-center justify-center text-indigo-400 mb-4 shadow-inner">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {companyConfig.mission}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: SERVICES OVERVIEW
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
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
              className="p-7 rounded-3xl bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
                <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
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

      {/* =========================================================================
          SECTION 6: PIXZORA PLATFORM FEATURE OVERVIEW
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            The Pixzora Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Designed for Speed, Visibility & Rigor
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {companyConfig.platformFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] flex gap-5 items-start hover:border-white/20 transition-all"
            >
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-cyan-400 shrink-0">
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

      {/* =========================================================================
          SECTION 7: HOW THE PLATFORM WORKS
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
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
              className="p-7 rounded-3xl bg-white/[0.02] border border-white/[0.06] relative"
            >
              <span className="text-3xl font-extrabold text-cyan-400/40 block mb-3 font-mono">
                {step.step}
              </span>
              <h3 className="text-base font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTIONS 8 & 9: CUSTOMER BENEFITS & WHY CHOOSE PIXZORA LABS
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            The Difference
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Choose Pixzora Labs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyConfig.whyChooseUs.map((item, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-white/[0.02] border border-white/[0.06] space-y-3"
            >
              <div className="w-8 h-8 rounded-xl bg-cyan-950/60 border border-cyan-800 text-cyan-400 flex items-center justify-center font-bold text-xs">
                {idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: CONTACT CALL TO ACTION
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-tr from-cyan-950/50 via-slate-900 to-indigo-950/50 border border-white/10 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ready to Accelerate Your Product Roadmap?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Partner with Pixzora Labs for enterprise software engineering, robust system architecture, and transparent deliverable tracking.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-semibold text-sm transition-all shadow-md"
            >
              Contact Our Engineering Desk
            </Link>
            <Link
              to="/client/register"
              className="px-7 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-white font-semibold text-sm border border-white/20 transition-all"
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
