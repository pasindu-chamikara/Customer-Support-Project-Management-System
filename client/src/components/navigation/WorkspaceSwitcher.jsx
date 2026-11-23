import React, { useState } from 'react';
import { ChevronDown, Building2, Check, ArrowRightLeft } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore.js';
import { useNavigate } from 'react-router-dom';

export const WorkspaceSwitcher = ({ currentWorkspaceName = 'Pixzora Core' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, switchWorkspaceType } = useAuthStore();
  const navigate = useNavigate();

  const workspaces = [
    { id: 'ws_primary', name: 'Pixzora Core Workspace', type: 'HOST', active: true },
    { id: 'ws_client', name: 'Client Delivery Portal', type: 'CUSTOMER', active: false },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 transition text-left cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            P
          </div>
          <div className="truncate">
            <div className="text-xs font-semibold text-white truncate">{user?.companyName || user?.organisationName || currentWorkspaceName}</div>
            <div className="text-[10px] text-slate-400 font-mono capitalize">{user?.userType?.toLowerCase() || 'internal'} workspace</div>
          </div>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-1 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Available Workspaces
            </div>

            {workspaces.map((ws) => (
              <button
                key={ws.id}
                onClick={() => {
                  setIsOpen(false);
                  if (ws.type === 'CUSTOMER') {
                    switchWorkspaceType('CUSTOMER');
                    navigate('/client/dashboard');
                  } else {
                    switchWorkspaceType('INTERNAL');
                    navigate('/staff/dashboard');
                  }
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer text-left"
              >
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-brand-400" />
                  <span>{ws.name}</span>
                </div>
                {((ws.type === 'CUSTOMER' && user?.userType === 'CUSTOMER') ||
                  (ws.type === 'HOST' && user?.userType !== 'CUSTOMER')) && (
                  <Check className="w-3.5 h-3.5 text-brand-400" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
