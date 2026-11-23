import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  // Map route segment to human readable label
  const segmentLabels = {
    app: 'Pixzora',
    dashboard: 'Home Dashboard',
    planner: 'Planner',
    ai: 'AI Copilot',
    teams: 'Teams & Workload',
    timesheet: 'Timesheet',
    inbox: 'Inbox',
    'my-tasks': 'My Tasks',
    projects: 'Projects',
    customers: 'Customers',
    support: 'Customer Support SLA',
    documents: 'Documents & Wiki',
    reports: 'Reports & Analytics',
    goals: 'Goals & OKRs',
    automations: 'Automations',
    integrations: 'Integrations',
    settings: 'Settings & Administration',
    admin: 'Administration',
  };

  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium overflow-hidden">
      <Link
        to="/app/dashboard"
        className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition shrink-0"
      >
        <Home className="w-3.5 h-3.5" />
      </Link>

      {pathSegments.slice(1).map((seg, idx) => {
        const isLast = idx === pathSegments.length - 2;
        const label = segmentLabels[seg] || seg.replace(/-/g, ' ');

        return (
          <React.Fragment key={seg}>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            <span
              className={`capitalize truncate ${
                isLast ? 'text-slate-900 font-semibold' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {label}
            </span>
          </React.Fragment>
        );
      })}
    </nav>
  );
};
