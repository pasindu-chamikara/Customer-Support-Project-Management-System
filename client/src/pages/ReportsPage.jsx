import React from 'react';
import { BarChart3, TrendingUp, CheckCircle, Clock } from 'lucide-react';

export const ReportsPage = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Executive Reports & Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">Sprint velocity, cycle time, customer resolution rate, and team capacity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Average Cycle Time</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">2.4 days</div>
          <div className="text-xs text-emerald-600 mt-1">Within target threshold</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SLA Resolution Rate</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">98.5%</div>
          <div className="text-xs text-emerald-600 mt-1">SLA compliance met</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Workload Capacity</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">82%</div>
          <div className="text-xs text-slate-500 mt-1">Healthy team utilization</div>
        </div>
      </div>
    </div>
  );
};
