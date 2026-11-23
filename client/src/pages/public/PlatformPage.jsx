import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, CheckCircle2, Shield, Users, BarChart3, ArrowRight } from 'lucide-react';
import { companyConfig } from '../../config/companyConfig.js';

export function PlatformPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
          Platform Architecture
        </span>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          The Pixzora Work Management Engine
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          A single platform unifying internal engineering execution with verified client transparency.
        </p>
      </div>

      {/* Two Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-slate-900/60 border border-cyan-800/60 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-cyan-950 text-cyan-400 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-white">Client Portal</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A secure, streamlined environment designed for stakeholders, product managers, and executives. View sprint progress, test deliverables, raise SLA tickets, and approve project milestones.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 pt-2 border-t border-slate-800">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Sanitized, customer-visible task tracking</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Deliverable approvals and acceptance sign-offs</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Formal support desk with response SLA tracking</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              to="/client/login"
              className="text-xs font-semibold text-cyan-400 hover:underline"
            >
              Sign into Client Portal →
            </Link>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-slate-900/60 border border-brand-800/60 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-brand-950 text-brand-400 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-white">Internal Staff Workspace</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            ClickUp-inspired dual-sidebar navigation providing deep productivity tooling: Planner, AI Assistant, Timesheets, Kanban boards, Hierarchical lists, and Sprint workloads.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 pt-2 border-t border-slate-800">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-400" />
              <span>16 primary navigation destinations + secondary tree</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-400" />
              <span>Granular RBAC with 11 internal engineering roles</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-400" />
              <span>SLA closure review gates and sprint velocity metrics</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              to="/staff/login"
              className="text-xs font-semibold text-brand-400 hover:underline"
            >
              Sign into Staff Workspace →
            </Link>
          </div>
        </div>
      </div>

      {/* Feature List */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white text-center">Core Platform Capabilities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {companyConfig.platformFeatures.map((feat, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 space-y-2">
              <h4 className="text-base font-semibold text-white">{feat.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
