import React from 'react';
import { FileText, Plus, Folder, Search } from 'lucide-react';

export const DocumentsPage = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Documents & Project Wikis</h1>
          <p className="text-sm text-slate-500 mt-1">Rich-text specifications, architecture decisions, and customer guides.</p>
        </div>
        <button className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium transition flex items-center gap-2 shadow-sm">
          <Plus className="w-4 h-4" />
          <span>New Document</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-sm">
        <FileText className="w-12 h-12 text-brand-500 mx-auto mb-3 opacity-90" />
        <h3 className="text-base font-bold text-slate-800">Project Knowledge Base</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Create rich markdown and document versions with segregated internal or customer-visible access.
        </p>
      </div>
    </div>
  );
};
