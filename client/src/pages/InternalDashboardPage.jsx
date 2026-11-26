import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  FolderGit2, 
  LifeBuoy, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  ArrowUpRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import { ApiClient } from '../services/apiClient.js';
import { CreateProjectModal } from '../components/CreateProjectModal.jsx';

export const InternalDashboardPage = () => {
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectCount, setProjectCount] = useState(0);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    ApiClient.get('/health/ready')
      .then((res) => setHealthData(res.data))
      .catch((err) => console.error('Health fetch failed:', err))
      .finally(() => setLoading(false));

    ApiClient.get('/projects')
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setProjectCount(res.data.length);
        }
      })
      .catch(() => {});

    ApiClient.get('/users')
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setUsers(res.data);
        }
      })
      .catch(() => {});
  }, []);

  const handleProjectCreated = (newProject) => {
    setProjectCount((prev) => prev + 1);
  };

  const pendingApprovals = users.filter((u) => u.status === 'PENDING');
  const customerCount = users.filter((u) => u.userType === 'CUSTOMER').length;

  const stats = [
    { title: 'Active Projects', value: String(projectCount), change: 'Tracked in workspace', icon: FolderGit2, color: 'text-indigo-600 bg-indigo-50' },
    { title: 'Customer Tickets', value: '0', change: 'No pending items', icon: LifeBuoy, color: 'text-amber-600 bg-amber-50' },
    { 
      title: 'Customer Accounts', 
      value: String(customerCount), 
      change: pendingApprovals.length > 0 ? `${pendingApprovals.length} pending review` : 'All accounts verified', 
      icon: Users, 
      color: 'text-emerald-600 bg-emerald-50' 
    },
    { title: 'Sprint Velocity', value: '0 pts', change: 'Current iteration', icon: TrendingUp, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Executive Operations Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Cross-project health, team workload, and customer SLA monitoring.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm transition cursor-pointer"
          >
            + New Project
          </button>
        </div>
      </div>

      {/* Pending Approvals Alert Banner */}
      {pendingApprovals.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm animate-in fade-in">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-600 shrink-0">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>{pendingApprovals.length} Client Registration{pendingApprovals.length > 1 ? 's' : ''} Awaiting Review</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white uppercase">Action Required</span>
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                New clients have applied for portal access. Review client details and approve accounts to grant them workspace access.
              </p>
            </div>
          </div>
          <Link
            to="/staff/settings?tab=pending"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition shrink-0 cursor-pointer"
          >
            <span>Review & Approve ({pendingApprovals.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.title}</span>
                <div className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
                  <span className="text-emerald-600 font-medium">{stat.change}</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Backend & Database Health Status Card */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-600" />
            <h2 className="font-semibold text-slate-900">Platform Core Health & Diagnostic Status</h2>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
            healthData?.status === 'UP' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
          }`}>
            <span className={`w-2 h-2 rounded-full ${healthData?.status === 'UP' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            {healthData?.status || (loading ? 'Checking...' : 'Degraded')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">API Gateway</div>
            <div className="font-semibold text-slate-800 mt-1">Operational (HTTP / HTTPS)</div>
            <div className="text-xs text-slate-400 mt-0.5">Uptime: {healthData?.uptimeSeconds || 0}s</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">Database Connection</div>
            <div className="font-semibold text-slate-800 mt-1">
              {healthData?.dependencies?.database?.state || 'Checking MongoDB...'}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">Pool: 50 max connections</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-xs text-slate-500">Node Runtime</div>
            <div className="font-semibold text-slate-800 mt-1">{healthData?.system?.nodeVersion || 'v22.x'}</div>
            <div className="text-xs text-slate-400 mt-0.5">Heap: {healthData?.system?.memoryUsageMb?.heapUsed || '0'} MB</div>
          </div>
        </div>
      </div>

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProjectCreated={handleProjectCreated}
      />
    </div>
  );
};
