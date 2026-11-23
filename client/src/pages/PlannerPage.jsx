import React from 'react';
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

export const PlannerPage = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Interactive Work Planner</h1>
          <p className="text-sm text-slate-500 mt-1">Schedule sprints, task deadlines, and delivery milestones.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-600 transition">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold px-3 py-1.5 bg-white border border-slate-200 rounded-lg">
            November 2026
          </span>
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-600 transition">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
        <Calendar className="w-12 h-12 text-brand-500 mx-auto mb-3 opacity-90" />
        <h3 className="text-base font-bold text-slate-800">Sprint & Schedule Planner</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Tasks from your active lists will appear here on your project calendar and timeline.
        </p>
      </div>
    </div>
  );
};
