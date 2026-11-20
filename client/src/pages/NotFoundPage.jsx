import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center text-2xl font-bold mb-4 border border-brand-100">
        404
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">
        The workspace resource or portal view you requested does not exist or you lack sufficient access permissions.
      </p>
      <Link
        to="/app/dashboard"
        className="mt-6 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition"
      >
        Return to Dashboard
      </Link>
    </div>
  );
};
