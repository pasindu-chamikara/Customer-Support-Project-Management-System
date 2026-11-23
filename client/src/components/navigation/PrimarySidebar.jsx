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

  // 16 Core ClickUp-inspired destinations (anchored to /staff)
  const primaryNavItems = [
    { label: 'Home', path: '/staff/dashboard', icon: Home },
    { label: 'Planner', path: '/staff/planner', icon: Calendar },
    { label: 'AI Assistant', path: '/staff/ai', icon: Sparkles, badge: 'AI' },
    { label: 'Inbox', path: '/staff/inbox', icon: Inbox, badge: '3' },
    { label: 'My Tasks', path: '/staff/my-tasks', icon: CheckSquare },
    { label: 'Projects', path: '/staff/projects', icon: FolderKanban },
    { label: 'Teams', path: '/staff/teams', icon: Users },
    { label: 'Timesheet', path: '/staff/timesheet', icon: Clock },
    { label: 'Customers', path: '/staff/customers', icon: Building2 },
    { label: 'Support SLA', path: '/staff/support', icon: LifeBuoy },
    { label: 'Documents', path: '/staff/documents', icon: FileText },
    { label: 'Reports', path: '/staff/reports', icon: BarChart3 },
  ];

  // Secondary destinations grouped under "More"
  const secondaryNavItems = [
    { label: 'Goals & OKRs', path: '/staff/goals', icon: Target },
    { label: 'Automations', path: '/staff/automations', icon: Zap },
    { label: 'Integrations', path: '/staff/integrations', icon: Cpu },
    { label: 'Administration', path: '/staff/settings', icon: Settings, adminOnly: true },
  ];

  return (
    <aside
      className={`bg-slate-950 text-slate-400 border-r border-slate-900 flex flex-col shrink-0 transition-all duration-200 select-none ${
        isCollapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Brand Icon Header */}
      <div className="h-14 flex items-center justify-between px-3.5 border-b border-slate-900">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-500/20 shrink-0">
            P
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <span className="font-bold text-sm text-white tracking-tight">PIXZORA</span>
              <span className="block text-[10px] text-brand-400 font-mono tracking-wider">WORKSPACE</span>
            </div>
          )}
        </div>

        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-900 transition"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Main 12 Navigation Items */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {primaryNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-2.5 py-2 rounded-lg text-xs font-medium transition group ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
              {!isCollapsed && (
                <div className="flex items-center justify-between flex-1 truncate">
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-brand-900/60 text-brand-300 border border-brand-800">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          );
        })}

        {/* Collapsible "More" Group for secondary destinations */}
        {!isCollapsed && (
          <div className="pt-2">
            <button
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className="w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-300 transition"
            >
              <span>More</span>
              <MoreHorizontal className="w-3.5 h-3.5" />
            </button>

            {isMoreOpen && (
              <div className="space-y-0.5 mt-1 pl-1 border-l border-slate-800 ml-3">
                {secondaryNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-2 py-1.5 rounded-md text-xs transition ${
                          isActive
                            ? 'text-brand-400 bg-brand-950/40 font-medium'
                            : 'text-slate-400 hover:text-white hover:bg-slate-900'
                        }`
                      }
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* User Profile / Status pill in Footer */}
      <div className="p-3 border-t border-slate-900 flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-medium flex items-center justify-center text-xs shrink-0">
          {user?.firstName?.[0] || 'U'}
        </div>
        {!isCollapsed && (
          <div className="truncate flex-1">
            <div className="text-xs font-semibold text-slate-200 truncate">
              {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Developer'}
            </div>
            <div className="text-[10px] text-slate-500 font-mono capitalize">
              {user?.globalRole?.toLowerCase() || 'staff'}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
