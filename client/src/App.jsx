import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './layouts/AppShell.jsx';
import { CustomerLayout } from './layouts/CustomerLayout.jsx';
import { InternalDashboardPage } from './pages/InternalDashboardPage.jsx';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { SupportPage } from './pages/SupportPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { AdminSettingsPage } from './pages/AdminSettingsPage.jsx';
import { PlannerPage } from './pages/PlannerPage.jsx';
import { AIAssistantPage } from './pages/AIAssistantPage.jsx';
import { InboxPage } from './pages/InboxPage.jsx';
import { MyTasksPage } from './pages/MyTasksPage.jsx';
import { DocumentsPage } from './pages/DocumentsPage.jsx';
import { ReportsPage } from './pages/ReportsPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Root redirect */}
      <Route path="/" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Internal Workspace Experience (ClickUp-Inspired AppShell) */}
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<InternalDashboardPage />} />
        <Route path="planner" element={<PlannerPage />} />
        <Route path="ai" element={<AIAssistantPage />} />
        <Route path="inbox" element={<InboxPage />} />
        <Route path="my-tasks" element={<MyTasksPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="teams" element={<AdminSettingsPage />} />
        <Route path="timesheet" element={<ReportsPage />} />
        <Route path="customers" element={<ProjectsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="goals" element={<ReportsPage />} />
        <Route path="automations" element={<AdminSettingsPage />} />
        <Route path="integrations" element={<AdminSettingsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="admin" element={<AdminSettingsPage />} />
        <Route path="work-items" element={<ProjectsPage />} />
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
