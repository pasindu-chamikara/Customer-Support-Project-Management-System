import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  LifeBuoy, 
  FileText, 
  Bell, 
  ArrowRightLeft,
  CheckCircle2,
  ExternalLink,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';

export const CustomerLayout = () => {
  const { user, logout, switchWorkspaceType } = useAuthStore();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Client Overview', path: '/portal/dashboard', icon: LayoutDashboard },
    { label: 'Authorised Projects', path: '/portal/projects', icon: FolderKanban },
    { label: 'Support & Tickets', path: '/portal/support', icon: LifeBuoy },
    { label: 'Deliverables & Sign-Offs', path: '/portal/deliverables', icon: CheckCircle2 },
    { label: 'Shared Documents', path: '/portal/documents', icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Customer Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col border-r border-slate-800">
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/20">
              P
            </div>
            <div>
              <span className="font-semibold text-white tracking-tight">PIXZORA</span>
              <span className="block text-[10px] text-emerald-400 uppercase tracking-widest font-mono">Client Workspace</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800/60">
            PORTAL
          </span>
        </div>

        {/* Customer Organisation Identity */}
        <div className="px-4 py-3 mx-3 my-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40">
          <div className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">Client Organisation</div>
          <div className="text-sm font-medium text-white truncate">{user?.organisationName || 'Acme Global Corp'}</div>
          <div className="text-xs text-slate-400 font-mono mt-0.5">{user?.globalRole}</div>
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
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Switcher Back to Internal */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/40 space-y-2">
          <button
            onClick={() => {
              switchWorkspaceType('INTERNAL');
              navigate('/app/dashboard');
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-md border border-slate-700 transition"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400" />
            <span>Switch to Internal Hub</span>
          </button>
        </div>
      </aside>

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="text-sm font-medium text-slate-900">
            Customer Collaboration Portal
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition">
              <Bell className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-medium flex items-center justify-center text-xs shadow-inner">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'C'}
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-semibold text-slate-900">
                  {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Guest Client'}
                </div>
                <div className="text-[11px] text-slate-500">{user?.email || 'Client Contact'}</div>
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
                  className="text-xs font-medium text-emerald-600 hover:underline ml-2"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
