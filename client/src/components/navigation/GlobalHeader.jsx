import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Bell, 
  LogOut, 
  FolderPlus, 
  CheckSquare, 
  LifeBuoy, 
  FileText, 
  ChevronDown,
  Menu
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs.jsx';
import { useAuthStore } from '../../stores/authStore.js';
import { useNavigate } from 'react-router-dom';

export const GlobalHeader = ({ onToggleMobileSidebar, onOpenQuickCreate, onOpenSearch }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 z-20 shrink-0 font-sans">
      {/* Left: Mobile trigger & Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition"
        >
          <Menu className="w-4 h-4" />
        </button>

        <Breadcrumbs />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Ctrl+K Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-lg text-xs font-medium border border-slate-200 transition cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search or command...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white rounded border border-slate-300 text-slate-500">
            Ctrl K
          </kbd>
        </button>

        {/* Global Quick Create '+' Button */}
        <div className="relative">
          <button
            onClick={() => setIsQuickCreateOpen(!isQuickCreateOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-semibold shadow-sm shadow-brand-500/20 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Create</span>
            <ChevronDown className="w-3 h-3 opacity-80" />
          </button>

          {isQuickCreateOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsQuickCreateOpen(false)} />
              <div className="absolute right-0 top-full mt-1.5 z-50 w-52 bg-white rounded-xl shadow-2xl border border-slate-200 p-1.5 space-y-0.5 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Quick Create
                </div>

                <button
                  onClick={() => {
                    setIsQuickCreateOpen(false);
                    navigate('/app/projects');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition text-left cursor-pointer"
                >
                  <FolderPlus className="w-4 h-4 text-brand-600" />
                  <span>New Project</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuickCreateOpen(false);
                    navigate('/app/work-items');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition text-left cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4 text-indigo-600" />
                  <span>New Task</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuickCreateOpen(false);
                    navigate('/app/support');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition text-left cursor-pointer"
                >
                  <LifeBuoy className="w-4 h-4 text-amber-600" />
                  <span>New Support Ticket</span>
                </button>

                <button
                  onClick={() => {
                    setIsQuickCreateOpen(false);
                    navigate('/app/documents');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700 rounded-lg transition text-left cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>New Document</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Notification Bell */}
        <button
          onClick={() => navigate('/app/inbox')}
          className="relative p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
          title="Inbox & Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
        </button>

        {/* User Role Badge */}
        {user?.globalRole && (
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-brand-50 text-brand-700 border border-brand-200">
            {user.globalRole}
          </span>
        )}

        {/* Profile Avatar Pill */}
        <div className="relative">
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-medium flex items-center justify-center text-xs shadow-sm">
              {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <span className="text-xs font-semibold text-slate-800 hidden sm:inline truncate max-w-[100px]">
              {user?.firstName || 'User'}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:inline" />
          </button>

          {isProfileMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-1.5 z-50 w-52 bg-white rounded-xl shadow-2xl border border-slate-200 p-1.5 space-y-1 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-2 border-b border-slate-100">
                  <div className="text-xs font-semibold text-slate-900 truncate">
                    {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Guest'}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">{user?.email}</div>
                </div>

                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    navigate('/staff/settings');
                  }}
                  className="w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-100 rounded-lg text-left transition"
                >
                  Settings & Roles
                </button>

                <button
                  onClick={async () => {
                    setIsProfileMenuOpen(false);
                    await logout();
                    navigate('/staff/login');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg text-left transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
