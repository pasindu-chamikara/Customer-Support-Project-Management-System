import React, { useState, useEffect } from 'react';
import { FolderGit2, Plus, Users, Calendar, Filter, CheckCircle2, Search, Trash2, Lock } from 'lucide-react';
import { ApiClient } from '../services/apiClient.js';
import { CreateProjectModal } from '../components/CreateProjectModal.jsx';
import { useAuthStore } from '../stores/authStore.js';

export const ProjectsPage = () => {
  const { user } = useAuthStore();
  const canManageProjects = ['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'].includes(user?.globalRole);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await ApiClient.get('/projects');
      if (res.data && Array.isArray(res.data)) {
        setProjects(res.data);
      }
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleProjectCreated = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
    setToastMessage(`Project "${newProject.name}" (${newProject.key}) was created successfully!`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleDeleteProject = async (e, project) => {
    e.stopPropagation();
    if (!canManageProjects) return;
    const projectId = project.id || project._id;
    try {
      await ApiClient.delete(`/projects/${projectId}`);
      setProjects((prev) => prev.filter((p) => (p.id || p._id) !== projectId));
      setToastMessage(`Project "${project.name}" (${project.key}) was deleted.`);
      setTimeout(() => setToastMessage(null), 5000);
    } catch (err) {
      setToastMessage(err.message || 'Failed to delete project');
      setTimeout(() => setToastMessage(null), 5000);
    }
  };

  const filteredProjects = projects.filter((p) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      p.name?.toLowerCase().includes(term) ||
      p.key?.toLowerCase().includes(term) ||
      p.customerName?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Success Notification Banner */}
      {toastMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl flex items-center gap-3 shadow-sm animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header and Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projects & Delivery Workspaces</h1>
          <p className="text-sm text-slate-500 mt-1">Manage all internal development and contracted customer projects.</p>
        </div>
        <div className="flex items-center gap-3">
          {canManageProjects ? (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm transition flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create Project
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-500 font-medium">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Project creation restricted to Admins & Project Managers</span>
            </div>
          )}
        </div>
      </div>

      {/* Projects Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-sm font-medium text-slate-700">
            All Registered Projects ({filteredProjects.length})
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or keys..."
                className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:outline-none w-48 sm:w-64"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading workspaces...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-12 text-center">
            <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-800">No projects found</h3>
            <p className="text-xs text-slate-500 mt-1">Get started by creating your first delivery project.</p>
            {canManageProjects && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 px-3 py-1.5 bg-brand-600 text-white text-xs font-medium rounded-md hover:bg-brand-700 transition"
              >
                + Create Project
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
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
                {filteredProjects.map((p) => (
                  <tr key={p.id || p._id || p.key} className="hover:bg-slate-50/80 transition cursor-pointer">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {p.key}
                        </span>
                        <div>
                          <div className="font-semibold text-slate-900">{p.name}</div>
                          {p.description && (
                            <div className="text-xs text-slate-400 truncate max-w-xs">{p.description}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{p.customerName || p.customer || '—'}</td>
                    <td className="py-3.5 px-4 text-slate-600">{p.projectManager || p.manager || 'Unassigned'}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${p.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : p.status === 'PLANNING'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-slate-700">
                      <div className="flex items-center justify-end gap-3">
                        <span>{p.tasksCount || p.tasks || 0} items</span>
                        {canManageProjects && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteProject(e, p)}
                            title="Delete project"
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Interactive Modal */}
      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />
    </div>
  );
};
