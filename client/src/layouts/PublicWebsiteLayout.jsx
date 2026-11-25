import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronRight,
  Briefcase,
  Users,
  Sparkles,
} from 'lucide-react';
import { companyConfig } from '../config/companyConfig.js';

export function PublicWebsiteLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Products', path: '/platform' },
    { label: 'Solutions', path: '/services' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Company', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#07080d] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">
      {/* Sleek Floating Header matching Dribbble reference */}
      <header className="sticky top-0 z-50 bg-[#07080d]/75 backdrop-blur-xl border-b border-white/[0.06] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Geometric 3D Isometric Brand Glyph */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-900 to-slate-800 border border-white/10 flex items-center justify-center shadow-lg shadow-cyan-500/10 group-hover:border-cyan-500/40 transition-all duration-300">
              {/* Isometric 3D Layered Cube SVG */}
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-8 4.5v9L12 21l8-4.5v-9L12 3z" />
                <path d="M12 12 4 7.5" />
                <path d="m12 12 8-4.5" />
                <path d="M12 12v9" />
              </svg>
              <div className="absolute inset-0 rounded-xl bg-cyan-400/10 blur-sm -z-10 group-hover:bg-cyan-400/20 transition" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                {companyConfig.name}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links (Clean, muted, centered like reference shot) */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/' ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons matching Dribbble layout (Sign In + Action Pill) */}
          <div className="hidden sm:flex items-center gap-3 relative z-20">
            {/* Client Login - Clean glass text button */}
            <Link
              to="/client/login"
              className="text-sm font-medium text-slate-300 hover:text-white px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer hover:bg-white/[0.05]"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Client Login</span>
            </Link>

            {/* Staff Login / Get Started - Crisp luminous pill button */}
            <Link
              to="/staff/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-slate-950 bg-white hover:bg-slate-100 shadow-md shadow-white/10 transition-all hover:scale-105 cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-slate-900" />
              <span>Staff Login</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-white/[0.08] bg-[#0c0d14]/95 backdrop-blur-2xl px-5 pt-3 pb-6 space-y-3">
            <div className="space-y-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-slate-200 hover:text-white hover:bg-white/5"
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
              <Link
                to="/client/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl text-xs font-semibold text-cyan-300 bg-cyan-950/40 border border-cyan-800/60 flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Client Login</span>
              </Link>
              <Link
                to="/staff/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-full text-xs font-semibold text-slate-950 bg-white hover:bg-slate-100 flex items-center justify-center gap-2"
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

      {/* Professional Footer (Section 11) with matching subtle glass aesthetic */}
      <footer className="bg-[#050609] border-t border-white/[0.06] pt-16 pb-12 relative overflow-hidden">
        {/* Soft bottom ambient glow */}
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[250px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">
            {/* Col 1: Company Info */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m12 3-8 4.5v9L12 21l8-4.5v-9L12 3z" />
                  </svg>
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
                    className="hover:text-indigo-400 transition-colors flex items-center gap-1.5"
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
