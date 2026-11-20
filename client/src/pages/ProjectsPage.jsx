import React from 'react';
import { FolderGit2, Plus, Users, Calendar, Filter } from 'lucide-react';

export const ProjectsPage = () => {
  const projects = [
    { id: '1', key: 'PX', name: 'Pixzora Core Platform', customer: 'Internal', manager: 'Alex Morgan', status: 'ACTIVE', tasks: 48 },
    { id: '2', key: 'CMM', name: 'Cloud Migration & Modernization', customer: 'Acme Global Corp', manager: 'Sarah Jenkins', status: 'ACTIVE', tasks: 32 },
    { id: '3', key: 'CMA', name: 'Customer Mobile App 2.0', customer: 'Acme Global Corp', manager: 'David Chen', status: 'ACTIVE', tasks: 19 },
    { id: '4', key: 'FIN', name: 'FinTech Payment Integration', customer: 'Vertex Capital', manager: 'Alex Morgan', status: 'PLANNING', tasks: 8 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projects & Delivery Workspaces</h1>
          <p className="text-sm text-slate-500 mt-1">Manage all internal development and contracted customer projects.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm transition flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Project
          </button>
        </div>
      </div>

      {/* Projects Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="text-sm font-medium text-slate-700">All Registered Projects ({projects.length})</div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <th className="py-3 px-4">Project Key & Name</th>
              <th className="py-3 px-4">Client / Organisation</th>
              <th className="py-3 px-4">Project Manager</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Work Items</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/80 transition cursor-pointer">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {p.key}
                    </span>
                    <span className="font-semibold text-slate-900">{p.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-slate-600">{p.customer}</td>
                <td className="py-3.5 px-4 text-slate-600">{p.manager}</td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    p.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right font-semibold text-slate-700">{p.tasks} items</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
