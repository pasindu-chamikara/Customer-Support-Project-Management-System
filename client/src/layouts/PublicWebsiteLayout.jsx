import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Layers,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Shield,
  Briefcase,
  Users,
  LogIn,
} from 'lucide-react';
import { companyConfig } from '../config/companyConfig.js';

export function PublicWebsiteLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Platform', path: '/platform' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Corporate Announcement / Utility Bar */}
      <div className="bg-slate-900/80 border-b border-slate-800 text-xs py-2 px-4 sm:px-8 flex justify-between items-center text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>{companyConfig.tagline}</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span>Enterprise Portal Access:</span>
          <Link
            to="/client/login"
            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Client Portal →
          </Link>
          <span className="text-slate-700">|</span>
          <Link
            to="/staff/login"
            className="text-slate-300 hover:text-white font-medium transition-colors"
          >
            Staff Workspace →
          </Link>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-brand-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                {companyConfig.name}
              </span>
              <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                Software & Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/50'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Separate and clearly identifiable Client Login and Staff Login actions */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/client/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-700/50 hover:border-cyan-500 rounded-lg transition-all shadow-sm"
              title="Access Customer Collaboration Portal"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Client Login</span>
            </Link>

            <Link
              to="/staff/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 border border-brand-500/30 rounded-lg transition-all shadow-md shadow-brand-600/20"
              title="Access Internal Work Management Platform"
            >
              <Briefcase className="w-4 h-4 text-brand-200" />
              <span>Staff Login</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-800 bg-slate-900/95 px-4 pt-3 pb-6 space-y-3">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:text-white hover:bg-slate-800"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
              <Link
                to="/client/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium text-cyan-300 bg-cyan-950/80 border border-cyan-800 flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Client Login</span>
              </Link>
              <Link
                to="/staff/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-brand-600 hover:bg-brand-500 flex items-center justify-center gap-2"
              >
                <Briefcase className="w-4 h-4" />
                <span>Staff Login</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Professional Footer (Section 11) */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/70">
            {/* Col 1: Company Info */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-brand-600 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">
                  {companyConfig.name}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {companyConfig.description}
              </p>
              <div className="pt-2">
                <span className="text-xs text-slate-500">
                  {companyConfig.contact?.address}
                </span>
              </div>
            </div>

            {/* Col 2: Solutions */}
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">
                Engineering Services
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                {companyConfig.services.map((svc) => (
                  <li key={svc.id}>
                    <Link to="/services" className="hover:text-cyan-400 transition-colors">
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Platform & Portals */}
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">
                Portal Access
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link
                    to="/client/login"
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>Client Portal Login</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/client/register"
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>Register New Client Account</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/staff/login"
                    className="hover:text-brand-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>Internal Staff Portal</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </Link>
                </li>
                <li>
                  <Link to="/platform" className="hover:text-cyan-400 transition-colors">
                    Platform Features
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-cyan-400 transition-colors">
                    How Pixzora Works
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Corporate & Legal */}
            <div>
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-4">
                Company & Contact
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link to="/about" className="hover:text-slate-200 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-slate-200 transition-colors">
                    Contact Engineering Desk
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-slate-200 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-slate-200 transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
                <li className="pt-2 text-slate-500">
                  <span>General: </span>
                  <a
                    href={`mailto:${companyConfig.contact?.email}`}
                    className="text-cyan-400 hover:underline"
                  >
                    {companyConfig.contact?.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <div>
              &copy; {new Date().getFullYear()} {companyConfig.legalName}. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-slate-400 transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-slate-400 transition-colors">
                Terms
              </Link>
              <Link to="/contact" className="hover:text-slate-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
