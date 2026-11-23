import React, { useState } from 'react';
import { Inbox, Bell, Check, Filter } from 'lucide-react';

export const InboxPage = () => {
  const [filter, setFilter] = useState('all');

  const notifications = [
    {
      id: '1',
      title: 'Workspace Initialized',
      message: 'Pixzora Core Workspace hierarchy loaded successfully.',
      time: '10m ago',
      type: 'system',
      read: false,
    },
    {
      id: '2',
      title: 'Project Assigned',
      message: 'You have been granted access to project PX (Pixzora Core Platform).',
      time: '1h ago',
      type: 'project',
      read: true,
    },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Activity Inbox</h1>
          <p className="text-sm text-slate-500 mt-1">Direct mentions, task assignments, and review notifications.</p>
        </div>
        <button className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-200 hover:bg-brand-50 transition">
          <Check className="w-3.5 h-3.5" /> Mark all read
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 hover:bg-slate-50/80 transition flex items-start justify-between gap-4 ${
              !n.read ? 'bg-brand-50/20' : ''
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-slate-900">{n.title}</span>
                {!n.read && <span className="w-2 h-2 rounded-full bg-brand-600" />}
              </div>
              <p className="text-xs text-slate-600">{n.message}</p>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
