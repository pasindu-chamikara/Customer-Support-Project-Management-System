import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  Sparkles, 
  Users, 
  Clock, 
  Inbox, 
  CheckSquare, 
  FolderKanban, 
  Building2, 
  LifeBuoy, 
  FileText, 
  BarChart3, 
  Target, 
  Zap, 
  Cpu, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore.js';

export const PrimarySidebar = ({ isCollapsed, onToggleCollapse }) => {
  const { user } = useAuthStore();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  // 16 Core ClickUp-inspired destinations
  const primaryNavItems = [
    { label: 'Home', path: '/app/dashboard', icon: Home },
    { label: 'Planner', path: '/app/planner', icon: Calendar },
    { label: 'AI Assistant', path: '/app/ai', icon: Sparkles, badge: 'AI' },
    { label: 'Inbox', path: '/app/inbox', icon: Inbox, badge: '3' },
    { label: 'My Tasks', path: '/app/my-tasks', icon: CheckSquare },
    { label: 'Projects', path: '/app/projects', icon: FolderKanban },
    { label: 'Teams', path: '/app/teams', icon: Users },
    { label: 'Timesheet', path: '/app/timesheet', icon: Clock },
    { label: 'Customers', path: '/app/customers', icon: Building2 },
    { label: 'Support SLA', path: '/app/support', icon: LifeBuoy },
    { label: 'Documents', path: '/app/documents', icon: FileText },
    { label: 'Reports', path: '/app/reports', icon: BarChart3 },
  ];

  // Secondary destinations grouped under "More"
  const secondaryNavItems = [
    { label: 'Goals & OKRs', path: '/app/goals', icon: Target },
    { label: 'Automations', path: '/app/automations', icon: Zap },
    { label: 'Integrations', path: '/app/integrations', icon: Cpu },
    { label: 'Administration', path: '/app/settings', icon: Settings, adminOnly: true },
  ];

  return (
    <aside
      className={`bg-slate-950 text-slate-400 border-r border-slate-900 flex flex-col shrink-0 transition-all duration-200 select-none ${
        isCollapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Brand Icon Header */}
      <div className="h-14 flex items-center justify-between px-3.5 border-b border-slate-900 bg-slate-950/60">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-500/20 shrink-0">
            P
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <span className="font-bold text-white text-sm tracking-tight block">PIXZORA</span>
              <span className="text-[9px] text-brand-400 tracking-widest font-mono uppercase block -mt-0.5">Workspace</span>
            </div>
          )}
        </div>

        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand primary sidebar' : 'Collapse primary sidebar'}
          className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition cursor-pointer hidden lg:block"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {primaryNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium transition group cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white font-semibold shadow-sm shadow-brand-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                } ${isCollapsed ? 'justify-center px-0' : ''}`
              }
            >
              <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
              {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
              {!isCollapsed && item.badge && (
                <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-brand-900 text-brand-200 border border-brand-700/60">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        {/* More Menu Popover */}
        <div className="relative pt-1 border-t border-slate-900/80">
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            title="More destinations"
            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-900 transition cursor-pointer ${
              isCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <MoreHorizontal className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>More</span>}
          </button>

          {isMoreOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsMoreOpen(false)} />
              <div className="absolute left-full top-0 ml-2 z-50 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 animate-in fade-in duration-150">
                <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  More Features
                </div>
                {secondaryNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMoreOpen(false)}
                      className="flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-300 hover:bg-brand-600 hover:text-white rounded-lg transition"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Footer Role Scope */}
      <div className="p-2 border-t border-slate-900 bg-slate-950/40">
        {!isCollapsed ? (
          <div className="px-2 py-1.5 rounded-lg bg-slate-900/60 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="truncate">{user?.globalRole || 'SUPER_ADMIN'}</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" title="Online" />
          </div>
        )}
      </div>
    </aside>
  );
};
