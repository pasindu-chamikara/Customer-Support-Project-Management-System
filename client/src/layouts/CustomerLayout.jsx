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
    { label: 'Client Overview', path: '/client/dashboard', icon: LayoutDashboard },
    { label: 'Authorised Projects', path: '/client/projects', icon: FolderKanban },
    { label: 'Support & Tickets', path: '/client/support', icon: LifeBuoy },
    { label: 'Deliverables & Sign-Offs', path: '/client/deliverables', icon: CheckCircle2 },
    { label: 'Shared Documents', path: '/client/documents', icon: FileText },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/client/login');
  };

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
          <div className="text-sm font-medium text-white truncate">{user?.companyName || user?.organisationName || 'Partner Organisation'}</div>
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
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* User Identity & Logout */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0">
                {user?.firstName?.[0] || 'C'}
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-white truncate">
                  {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Client Partner'}
                </div>
                <div className="text-[11px] text-slate-400 truncate">{user?.email}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Sign Out of Client Portal"
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Body */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 shrink-0">
          <div>
            <h1 className="text-base font-bold text-slate-800">Client Collaboration Portal</h1>
            <p className="text-xs text-slate-500">Live deliverables, SLA support, and verified project progress.</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2 right-2 ring-2 ring-white"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Outlet */}
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
