import React, { useState } from 'react';
import { LifeBuoy, AlertCircle, CheckCircle, Clock, ShieldCheck, Plus } from 'lucide-react';

export const SupportPage = () => {
  const [tickets, setTickets] = useState([]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Customer Support & SLA Desk</h1>
          <p className="text-sm text-slate-500 mt-1">
            Enforces strict two-tier closure governance: Developers submit fixes, Administrators approve closure.
          </p>
        </div>
      </div>

      {/* Review Gate Notification Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-800">
          <span className="font-semibold">Support Governance Rule:</span> Developers cannot directly close customer support tickets. Completed fixes must be submitted for review (`WORK_SUBMITTED`) and approved by an Administrator before transitioning to `CLOSED`.
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 font-medium text-sm text-slate-700">
          Active Support Tickets ({tickets.length})
        </div>
        {tickets.length === 0 ? (
          <div className="p-12 text-center">
            <LifeBuoy className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-800">No active tickets</h3>
            <p className="text-xs text-slate-500 mt-1">Support tickets submitted by clients will appear here for review and resolution.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <div key={t.id} className="p-4 hover:bg-slate-50 transition flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {t.id}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                      {t.priority}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{t.customer}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-sm">{t.title}</h3>
                  <div className="text-xs text-slate-500">Assigned: {t.assignedDev || 'Unassigned'}</div>
                </div>

                <div className="flex items-center gap-3">
                  {t.reviewState === 'AWAITING_ADMIN_REVIEW' && (
                    <span className="px-3 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
                      Awaiting Admin Sign-off
                    </span>
                  )}
                  <button className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-md transition">
                    Review Ticket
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
