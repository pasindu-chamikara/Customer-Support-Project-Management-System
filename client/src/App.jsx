import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { InternalLayout } from './layouts/InternalLayout.jsx';
import { CustomerLayout } from './layouts/CustomerLayout.jsx';
import { InternalDashboardPage } from './pages/InternalDashboardPage.jsx';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { SupportPage } from './pages/SupportPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { AdminSettingsPage } from './pages/AdminSettingsPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Root redirect */}
      <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Internal Workspace Experience */}
      <Route path="/app" element={<InternalLayout />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<InternalDashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="work-items" element={<ProjectsPage />} />
        <Route path="customers" element={<ProjectsPage />} />
        <Route path="portfolios" element={<ProjectsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="admin" element={<AdminSettingsPage />} />
      </Route>

      {/* Dedicated Customer Portal Experience */}
      <Route path="/portal" element={<CustomerLayout />}>
        <Route index element={<Navigate to="/portal/dashboard" replace />} />
        <Route path="dashboard" element={<CustomerDashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="deliverables" element={<CustomerDashboardPage />} />
        <Route path="documents" element={<CustomerDashboardPage />} />
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
