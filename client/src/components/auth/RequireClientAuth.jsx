import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore.js';

export function RequireClientAuth({ children }) {
  const { user, isAuthenticated, fetchCurrentUser } = useAuthStore();
  const [isChecking, setIsChecking] = useState(!isAuthenticated);
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      fetchCurrentUser().finally(() => setIsChecking(false));
    } else {
      setIsChecking(false);
    }
  }, [isAuthenticated, fetchCurrentUser]);

  if (isChecking) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs">Authenticating client portal session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/client/login" state={{ from: location }} replace />;
  }

  if (user.status === 'PENDING') {
    return <Navigate to="/client/pending-approval" replace />;
  }

  if (user.userType !== 'CUSTOMER') {
    return <Navigate to="/staff/dashboard" replace />;
  }

  return children;
}
