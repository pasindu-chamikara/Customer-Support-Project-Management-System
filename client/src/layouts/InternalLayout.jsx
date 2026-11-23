import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  LifeBuoy, 
  Users, 
  Settings, 
  Layers, 
  Bell, 
  ChevronRight,
  ShieldAlert,
  ArrowRightLeft,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';

export const InternalLayout = () => {
  const { user, logout, switchWorkspaceType } = useAuthStore();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Executive Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Projects & Workspaces', path: '/app/projects', icon: FolderKanban },
    { label: 'Work Items & Backlog', path: '/app/work-items', icon: CheckSquare },
    { label: 'Customer Support SLA', path: '/app/support', icon: LifeBuoy },
    { label: 'Customer Accounts', path: '/app/customers', icon: Users },
    { label: 'Portfolios & Goals', path: '/app/portfolios', icon: Layers },
    { label: 'Settings & Administration', path: '/app/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-400 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-brand-500/20">
              P
            </div>
            <div>
              <span className="font-semibold text-white tracking-tight">PIXZORA</span>
              <span className="block text-[10px] text-brand-400 uppercase tracking-widest font-mono">Internal Hub</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-brand-950 text-brand-300 border border-brand-800/60">
            v1.0
          </span>
        </div>

        {/* Tenant Scope Indicator */}
        <div className="px-4 py-3 mx-3 my-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Host Workspace</div>
          <div className="text-sm font-medium text-white truncate">{user?.organisationName || 'Pixzora Workspace'}</div>
          <div className="text-xs text-brand-400 font-mono mt-0.5 font-semibold">{user?.globalRole || 'SUPER_ADMIN'}</div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Workspace Switcher Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/30 space-y-2">
          <button
            onClick={() => {
              switchWorkspaceType('CUSTOMER');
              navigate('/portal/dashboard');
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md border border-slate-700 transition"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-brand-400" />
            <span>Switch to Customer Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Workspace</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-medium capitalize">
              {window.location.pathname.split('/')[2] || 'Dashboard'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
            </button>

            {/* User Profile Pill */}
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              {user && (
                <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200">
                  {user.globalRole}
                </span>
              )}
              <div className="w-8 h-8 rounded-full bg-brand-600 text-white font-medium flex items-center justify-center text-xs shadow-inner">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-semibold text-slate-900">
                  {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Guest'}
                </div>
                <div className="text-[11px] text-slate-500">{user?.email || 'Not logged in'}</div>
              </div>

              {user ? (
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  title="Sign out"
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition ml-1"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="text-xs font-medium text-brand-600 hover:underline ml-2"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
