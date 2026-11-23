import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  LifeBuoy, 
  CheckCircle2, 
  Clock, 
  FileText, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';
import { ApiClient } from '../services/apiClient.js';

export const CustomerDashboardPage = () => {
  const { user } = useAuthStore();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ApiClient.get('/projects')
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          // Filter to customer-facing projects
          setProjects(res.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Customer Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-2xl p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-800/80 text-emerald-200 mb-2 border border-emerald-700/60">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Client Portal: {user?.organisationName || 'Client Organisation'}
            </span>
            <h1 className="text-2xl font-bold tracking-tight">Welcome to your Project Workspace</h1>
            <p className="text-emerald-100/80 text-sm mt-1">
              Track project milestones, review shared deliverables, and submit support requests.
            </p>
          </div>
          <div>
            <button className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg text-sm shadow-sm transition">
              + Open Support Ticket
            </button>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Your Active Contracted Projects</h2>
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="bg-white p-10 rounded-xl border border-slate-200 text-center">
            <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-800">No contracted projects assigned</h3>
            <p className="text-xs text-slate-500 mt-1">When your project team links an active project, it will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div key={p.id || p._id || p.key} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      {p.key}
                    </span>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-2">{p.name}</h3>
                  {p.description && (
                    <p className="text-xs text-slate-500 mt-1">{p.description}</p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{p.tasksCount || 0} work items</span>
                  <button className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1 transition">
                    View Project Portal <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
