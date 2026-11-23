import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PrimarySidebar } from '../components/navigation/PrimarySidebar.jsx';
import { SecondarySidebar } from '../components/navigation/SecondarySidebar.jsx';
import { GlobalHeader } from '../components/navigation/GlobalHeader.jsx';

export const AppShell = () => {
  const [isPrimaryCollapsed, setIsPrimaryCollapsed] = useState(false);
  const [isSecondaryCollapsed, setIsSecondaryCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans text-slate-800">
      {/* 1. Desktop Dual Sidebars */}
      <div className="hidden lg:flex shrink-0 h-full">
        <PrimarySidebar
          isCollapsed={isPrimaryCollapsed}
          onToggleCollapse={() => setIsPrimaryCollapsed(!isPrimaryCollapsed)}
        />
        <SecondarySidebar
          isCollapsed={isSecondaryCollapsed}
          onToggleCollapse={() => setIsSecondaryCollapsed(!isSecondaryCollapsed)}
        />
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden animate-in fade-in"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex lg:hidden transform transition-transform duration-200 ease-in-out ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <PrimarySidebar
          isCollapsed={false}
          onToggleCollapse={() => setIsMobileSidebarOpen(false)}
        />
        <SecondarySidebar
          isCollapsed={false}
          onToggleCollapse={() => setIsMobileSidebarOpen(false)}
        />
      </div>

      {/* 2. Main Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Global Header Bar */}
        <GlobalHeader
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          onOpenSearch={() => {
            // Trigger keyboard event for Ctrl+K
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
          }}
        />

        {/* Dynamic Route Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
