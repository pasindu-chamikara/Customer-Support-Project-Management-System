import React from 'react';
import { CheckSquare, Plus, Clock, AlertCircle } from 'lucide-react';

export const MyTasksPage = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Tasks & Assigned Work</h1>
          <p className="text-sm text-slate-500 mt-1">Cross-project task list prioritized for your active day.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
        <CheckSquare className="w-12 h-12 text-brand-500 mx-auto mb-3 opacity-90" />
        <h3 className="text-base font-bold text-slate-800">You're all caught up!</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Tasks assigned to you across all project spaces will aggregate here automatically.
        </p>
      </div>
    </div>
  );
};
