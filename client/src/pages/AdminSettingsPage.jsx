import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  ShieldCheck, 
  UserCheck, 
  Users, 
  Plus, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Sliders, 
  Lock, 
  Briefcase,
  X,
  Loader2,
  Check,
  Building2,
  Clock,
  Ban,
  ArrowRight,
  RotateCw,
  Eye,
  EyeOff,
  Key
} from 'lucide-react';
import { ApiClient } from '../services/apiClient.js';
import { useAuthStore } from '../stores/authStore.js';

export const AdminSettingsPage = ({ defaultTab }) => {
  const { user, setRole } = useAuthStore();
  const isAdmin = ['SUPER_ADMIN', 'ADMIN'].includes(user?.globalRole);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = defaultTab || searchParams.get('tab') || 'team';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const tabParam = defaultTab || searchParams.get('tab');
    if (tabParam && ['team', 'pending', 'matrix', 'workspace'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [defaultTab, searchParams]);

  // New member form
  const [inviteForm, setInviteForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    globalRole: 'DEVELOPER',
    department: 'Engineering',
  });
  const [inviteLoading, setInviteLoading] = useState(false);
  const [inviteError, setInviteError] = useState(null);

  const generateRandomStaffPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let pwd = '';
    for (let i = 0; i < 12; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setInviteForm((prev) => ({ ...prev, password: pwd }));
    setShowPassword(true);
  };

  // Load roles & users from API
  const fetchData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      setIsRefreshing(true);
      const [rolesRes, usersRes] = await Promise.all([
        ApiClient.get('/roles'),
        ApiClient.get('/users'),
      ]);

      if (rolesRes.data) setRoles(rolesRes.data);
      if (usersRes.data) setUsers(usersRes.data);
    } catch (err) {
      console.error('Failed to load admin settings:', err);
    } finally {
      if (!silent) setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh when tab switches
  useEffect(() => {
    fetchData(true);
  }, [activeTab]);

  // Periodic polling and refresh on window focus
  useEffect(() => {
    const onFocus = () => fetchData(true);
    window.addEventListener('focus', onFocus);
    const interval = setInterval(() => {
      fetchData(true);
    }, 8000);
    return () => {
      window.removeEventListener('focus', onFocus);
      clearInterval(interval);
    };
  }, []);

  // Update user role handler
  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await ApiClient.patch(`/users/${userId}/role`, { globalRole: newRole });
      if (res.data) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId || u._id === userId ? { ...u, globalRole: newRole } : u))
        );

        if (user && (user.id === userId || user._id === userId)) {
          setRole(newRole);
        }

        showToast(`Role updated to ${newRole} successfully`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to update role', true);
    }
  };

  // Role selection state for pending approvals
  const [selectedApprovalRoles, setSelectedApprovalRoles] = useState({});

  const handleSelectApprovalRole = (userId, role) => {
    setSelectedApprovalRoles((prev) => ({ ...prev, [userId]: role }));
  };

  // Approve customer account with selected role
  const handleApproveCustomer = async (userId) => {
    try {
      const chosenRole = selectedApprovalRoles[userId];
      const payload = chosenRole ? { globalRole: chosenRole } : {};
      const res = await ApiClient.patch(`/users/${userId}/approve`, payload);
      if (res.data) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId || u._id === userId
              ? { ...u, status: 'ACTIVE', globalRole: res.data.globalRole || chosenRole || u.globalRole, approvedAt: new Date() }
              : u
          )
        );
        showToast(`Account for ${res.data.email} approved as ${res.data.globalRole || chosenRole || 'Customer'}`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to approve customer account', true);
    }
  };

  // Reject / suspend customer account
  const handleRejectCustomer = async (userId) => {
    try {
      const res = await ApiClient.patch(`/users/${userId}/reject`);
      if (res.data) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId || u._id === userId ? { ...u, status: 'SUSPENDED' } : u
          )
        );
        showToast(`Customer application rejected and marked suspended`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to reject customer account', true);
    }
  };

  // Add new member handler (Admin only)
  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      setInviteError('Access restricted: Only administrators have permission to create staff accounts.');
      return;
    }

    if (!inviteForm.password || inviteForm.password.length < 8) {
      setInviteError('Staff password must be at least 8 characters long.');
      return;
    }

    setInviteLoading(true);
    setInviteError(null);

    try {
      const res = await ApiClient.post('/users', {
        firstName: inviteForm.firstName.trim(),
        lastName: inviteForm.lastName.trim(),
        email: inviteForm.email.trim(),
        password: inviteForm.password,
        globalRole: inviteForm.globalRole,
        department: inviteForm.department.trim() || 'Engineering',
        userType: 'INTERNAL',
      });
      if (res.data) {
        setUsers((prev) => [res.data, ...prev]);
        setIsInviteModalOpen(false);
        setInviteForm({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          globalRole: 'DEVELOPER',
          department: 'Engineering',
        });
        setShowPassword(false);
        showToast(`Staff account for ${res.data.email} created successfully. They can now log in at /staff/login using the assigned password.`);
      }
    } catch (err) {
      setInviteError(err.message || 'Failed to add staff member');
    } finally {
      setInviteLoading(false);
    }
  };

  const showToast = (msg, isError = false) => {
    setToastMessage({ text: msg, isError });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const pendingCustomers = users.filter((u) => u.status === 'PENDING');

  const filteredUsers = users.filter((u) => {
    if (u.status === 'PENDING') return false; // Shown under pending tab
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      u.firstName?.toLowerCase().includes(term) ||
      u.lastName?.toLowerCase().includes(term) ||
      u.email?.toLowerCase().includes(term) ||
      u.globalRole?.toLowerCase().includes(term) ||
      u.companyName?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`p-4 rounded-xl border flex items-center gap-3 shadow-md animate-in fade-in duration-200 ${
            toastMessage.isError
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          {toastMessage.isError ? (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          )}
          <span className="text-sm font-medium">{toastMessage.text}</span>
        </div>
      )}

      {/* Header and Live Role Simulator Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <ShieldCheck className="w-5 h-5 text-brand-400" />
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-300 font-mono">
              Administration & Access Control
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Staff Roles & RBAC Governance</h1>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Select and assign staff roles across Engineering, QA, Project Management, and manage pending client approvals.
          </p>
        </div>

        {/* Live Admin Role Switcher / Simulator & Refresh */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fetchData(true)}
            disabled={isRefreshing}
            title="Refresh Users & Pending Requests"
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <RotateCw className={`w-4 h-4 text-cyan-400 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Act As / Simulate Role
            </label>
            <div className="flex items-center gap-2">
              <select
                value={user?.globalRole || 'SUPER_ADMIN'}
                onChange={(e) => {
                  setRole(e.target.value);
                  showToast(`Switched active view to ${e.target.value}`);
                }}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-brand-300 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                {roles.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-slate-200 flex items-center gap-6 text-sm font-medium text-slate-500">
        <button
          onClick={() => setActiveTab('team')}
          className={`pb-3 border-b-2 transition flex items-center gap-2 ${
            activeTab === 'team'
              ? 'border-brand-600 text-brand-600 font-semibold'
              : 'border-transparent hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Team & Staff Roles</span>
        </button>

        <button
          onClick={() => setActiveTab('pending')}
          className={`pb-3 border-b-2 transition flex items-center gap-2 ${
            activeTab === 'pending'
              ? 'border-brand-600 text-brand-600 font-semibold'
              : 'border-transparent hover:text-slate-800'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Pending Client Approvals</span>
          {pendingCustomers.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white animate-pulse">
              {pendingCustomers.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('matrix')}
          className={`pb-3 border-b-2 transition flex items-center gap-2 ${
            activeTab === 'matrix'
              ? 'border-brand-600 text-brand-600 font-semibold'
              : 'border-transparent hover:text-slate-800'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Role Permissions Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-3 border-b-2 transition flex items-center gap-2 ${
            activeTab === 'workspace'
              ? 'border-brand-600 text-brand-600 font-semibold'
              : 'border-transparent hover:text-slate-800'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Workspace Preferences</span>
        </button>
      </div>

      {/* TAB 1: Team & Staff Role Assignment */}
      {activeTab === 'team' && (
        <div className="space-y-4">
          {pendingCustomers.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm animate-in fade-in">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 animate-pulse" />
                <div>
                  <div className="text-xs font-bold text-amber-900">
                    {pendingCustomers.length} Client Registration{pendingCustomers.length > 1 ? 's' : ''} Awaiting Approval
                  </div>
                  <div className="text-xs text-amber-800">
                    New client self-registrations require administrator approval before portal access is granted.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('pending');
                  setSearchParams({ tab: 'pending' });
                }}
                className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition shrink-0 cursor-pointer text-center"
              >
                Review Pending Approvals ({pendingCustomers.length}) →
              </button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search team by name, email, or role..."
                className="pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none w-72"
              />
            </div>

            {isAdmin ? (
              <button
                onClick={() => setIsInviteModalOpen(true)}
                className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm transition flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Staff Member</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-500 font-medium">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Staff provisioning restricted to Administrators</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-4">Member Name & Email</th>
                  <th className="py-3 px-4">Department / Company</th>
                  <th className="py-3 px-4">Assigned Role</th>
                  <th className="py-3 px-4">Role Quick Select</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {/* Active user row if present */}
                {user && (
                  <tr className="bg-brand-50/40 hover:bg-brand-50/70 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-600 text-white font-medium flex items-center justify-center text-xs shadow-sm">
                          {user.firstName?.[0] || 'U'}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 flex items-center gap-2">
                            <span>{user.firstName} {user.lastName}</span>
                            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-brand-200 text-brand-800">
                              You
                            </span>
                          </div>
                          <div className="text-xs text-slate-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{user.department || user.companyName || 'Executive'}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-800 border border-brand-200">
                        {user.globalRole}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={user.globalRole}
                        onChange={(e) => handleRoleChange(user.id || user._id, e.target.value)}
                        className="px-2.5 py-1 text-xs border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white font-medium"
                      >
                        {roles.map((r) => (
                          <option key={r.code} value={r.code}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Active
                      </span>
                    </td>
                  </tr>
                )}

                {/* Team members */}
                {filteredUsers.length === 0 && !user ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 text-sm">
                      No team members found. Click "Add Staff Member" to populate your workspace.
                    </td>
                  </tr>
                ) : (
                  filteredUsers
                    .filter((u) => u.email !== user?.email)
                    .map((m) => (
                      <tr key={m.id || m._id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-medium flex items-center justify-center text-xs">
                              {m.firstName?.[0] || 'M'}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900">{m.firstName} {m.lastName}</div>
                              <div className="text-xs text-slate-500">{m.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{m.department || m.companyName || 'Engineering'}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200">
                            {m.globalRole}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={m.globalRole}
                            onChange={(e) => handleRoleChange(m.id || m._id, e.target.value)}
                            className="px-2.5 py-1 text-xs border border-slate-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white font-medium"
                          >
                            {roles.map((r) => (
                              <option key={r.code} value={r.code}>
                                {r.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                            m.status === 'ACTIVE'
                              ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
                              : 'text-amber-600 bg-amber-50 border-amber-200'
                          }`}>
                            {m.status || 'Active'}
                          </span>
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Pending Client Approvals Queue */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 space-y-1">
              <span className="font-bold">Customer Portal Governance Queue: </span>
              <span>
                New client self-registrations remain in a pending state until reviewed and approved by an administrator. Approving an account grants access to the dedicated Client Collaboration Portal.
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-4">Client Contact</th>
                  <th className="py-3 px-4">Company / Organization</th>
                  <th className="py-3 px-4">Select Role on Approval</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {pendingCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      <UserCheck className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                      <div className="font-semibold text-slate-700">No Pending Client Approvals</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        All client registrations have been processed.
                      </div>
                    </td>
                  </tr>
                ) : (
                  pendingCustomers.map((c) => {
                    const cId = c.id || c._id;
                    return (
                      <tr key={cId} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-800 font-semibold flex items-center justify-center text-xs">
                              {c.firstName?.[0] || 'C'}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900">
                                {c.firstName} {c.lastName}
                              </div>
                              <div className="text-xs text-slate-500 font-mono">{c.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            <span>{c.companyName || 'Not Specified'}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={selectedApprovalRoles[cId] || c.globalRole || 'CUSTOMER_OWNER'}
                            onChange={(e) => handleSelectApprovalRole(cId, e.target.value)}
                            className="px-2.5 py-1 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white font-medium text-slate-800 shadow-sm cursor-pointer"
                          >
                            <optgroup label="Client & Partner Roles">
                              <option value="CUSTOMER_OWNER">Customer Owner (Full Control)</option>
                              <option value="CUSTOMER_ADMIN">Customer Admin (Team Admin)</option>
                              <option value="CUSTOMER_MEMBER">Customer Member (Standard)</option>
                              <option value="CUSTOMER_APPROVER">Customer Approver (Sign-off)</option>
                              <option value="CUSTOMER_VIEWER">Customer Viewer (Read-only)</option>
                            </optgroup>
                            <optgroup label="Internal Staff Roles">
                              <option value="DEVELOPER">Developer (Engineering)</option>
                              <option value="QA_ENGINEER">QA Engineer (Quality Assurance)</option>
                              <option value="PROJECT_MANAGER">Project Manager (PM Delivery)</option>
                              <option value="DESIGNER">Product Designer (UI/UX)</option>
                              <option value="ADMIN">Administrator (Staff Admin)</option>
                            </optgroup>
                          </select>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                            Pending Approval
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleRejectCustomer(cId)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-rose-50 hover:border-rose-300 text-slate-600 hover:text-rose-700 text-xs font-semibold transition"
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => handleApproveCustomer(cId)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition"
                          >
                            Approve Account
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Roles & Permissions Matrix */}
      {activeTab === 'matrix' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => (
            <div key={role.code} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-base">{role.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold border ${role.badgeColor || 'bg-slate-100'}`}>
                    {role.code}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">{role.description}</p>
                {role.note && (
                  <div className="mt-2 text-xs font-medium text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                    Important: {role.note}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Granted Capabilities:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {role.permissions.map((p) => (
                    <span key={p} className="text-[10px] font-mono px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Workspace Preferences */}
      {activeTab === 'workspace' && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 max-w-2xl">
          <h2 className="text-base font-bold text-slate-900">Workspace Information</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Company / Workspace Name</label>
            <input
              type="text"
              defaultValue="Pixzora Platform"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Default Timezone</label>
            <input
              type="text"
              defaultValue="UTC / Local"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>
          <div className="pt-2">
            <button className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium transition">
              Save Workspace Settings
            </button>
          </div>
        </div>
      )}

      {/* Add Staff Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">Add Staff Member</h2>
                  <p className="text-xs text-slate-500">Assign role and grant workspace permissions.</p>
                </div>
              </div>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {inviteError && (
              <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-800">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{inviteError}</span>
              </div>
            )}

            <form onSubmit={handleAddMember} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    First Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={inviteForm.firstName}
                    onChange={(e) => setInviteForm({ ...inviteForm, firstName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="e.g. Liam"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={inviteForm.lastName}
                    onChange={(e) => setInviteForm({ ...inviteForm, lastName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="e.g. Parker"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Work Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  placeholder="liam.parker@company.com"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Staff Login Password <span className="text-rose-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={generateRandomStaffPassword}
                    className="text-[11px] text-brand-600 hover:text-brand-700 font-medium underline flex items-center gap-1 cursor-pointer"
                  >
                    <Key className="w-3 h-3" />
                    <span>Generate Secure Password</span>
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={inviteForm.password}
                    onChange={(e) => setInviteForm({ ...inviteForm, password: e.target.value })}
                    className="w-full pr-10 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="Set initial password (min 8 characters)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  The staff member will use this email address and password to log in at <span className="font-mono text-slate-700">/staff/login</span>.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Role Assignment <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={inviteForm.globalRole}
                    onChange={(e) => setInviteForm({ ...inviteForm, globalRole: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white font-medium"
                  >
                    {roles.map((r) => (
                      <option key={r.code} value={r.code}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Department
                  </label>
                  <input
                    type="text"
                    value={inviteForm.department}
                    onChange={(e) => setInviteForm({ ...inviteForm, department: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    placeholder="Engineering / QA / Product"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  disabled={inviteLoading}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={inviteLoading}
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-lg shadow-sm shadow-brand-500/20 transition flex items-center gap-2 disabled:opacity-50"
                >
                  {inviteLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{inviteLoading ? 'Adding...' : 'Assign Role & Add'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
