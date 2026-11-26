import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicWebsiteLayout } from './layouts/PublicWebsiteLayout.jsx';
import { AppShell } from './layouts/AppShell.jsx';
import { CustomerLayout } from './layouts/CustomerLayout.jsx';

// Route Guards
import { RequireStaffAuth } from './components/auth/RequireStaffAuth.jsx';
import { RequireClientAuth } from './components/auth/RequireClientAuth.jsx';

// Public Pages
import { PublicHomePage } from './pages/public/PublicHomePage.jsx';
import { AboutPage } from './pages/public/AboutPage.jsx';
import { ServicesPage } from './pages/public/ServicesPage.jsx';
import { PlatformPage } from './pages/public/PlatformPage.jsx';
import { HowItWorksPage } from './pages/public/HowItWorksPage.jsx';
import { ContactPage } from './pages/public/ContactPage.jsx';
import { PrivacyPolicyPage, TermsPage } from './pages/public/LegalPages.jsx';

// Auth Pages
import { LoginPage } from './pages/LoginPage.jsx';
import { StaffLoginPage } from './pages/auth/StaffLoginPage.jsx';
import { StaffForgotPasswordPage } from './pages/auth/StaffForgotPasswordPage.jsx';
import { ClientLoginPage } from './pages/auth/ClientLoginPage.jsx';
import { ClientRegisterPage } from './pages/auth/ClientRegisterPage.jsx';
import { ClientPendingApprovalPage } from './pages/auth/ClientPendingApprovalPage.jsx';
import { ClientForgotPasswordPage } from './pages/auth/ClientForgotPasswordPage.jsx';

// Functional Work & Portal Pages
import { InternalDashboardPage } from './pages/InternalDashboardPage.jsx';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { SupportPage } from './pages/SupportPage.jsx';
import { AdminSettingsPage } from './pages/AdminSettingsPage.jsx';
import { PlannerPage } from './pages/PlannerPage.jsx';
import { AIAssistantPage } from './pages/AIAssistantPage.jsx';
import { InboxPage } from './pages/InboxPage.jsx';
import { MyTasksPage } from './pages/MyTasksPage.jsx';
import { DocumentsPage } from './pages/DocumentsPage.jsx';
import { ReportsPage } from './pages/ReportsPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* 1. PUBLIC WEBSITE EXPERIENCE */}
      <Route path="/" element={<PublicWebsiteLayout />}>
        <Route index element={<PublicHomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="platform" element={<PlatformPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPolicyPage />} />
        <Route path="terms" element={<TermsPage />} />
      </Route>

      {/* 2. AUTHENTICATION DESTINATIONS */}
      <Route path="/login" element={<LoginPage />} />

      <Route path="/staff/login" element={<StaffLoginPage />} />
      <Route path="/staff/forgot-password" element={<StaffForgotPasswordPage />} />

      <Route path="/client/login" element={<ClientLoginPage />} />
      <Route path="/client/register" element={<ClientRegisterPage />} />
      <Route path="/client/pending-approval" element={<ClientPendingApprovalPage />} />
      <Route path="/client/forgot-password" element={<ClientForgotPasswordPage />} />

      {/* 3. STAFF WORKSPACE EXPERIENCE (ClickUp-Inspired AppShell) */}
      <Route
        path="/staff"
        element={
          <RequireStaffAuth>
            <AppShell />
          </RequireStaffAuth>
        }
      >
        <Route index element={<Navigate to="/staff/dashboard" replace />} />
        <Route path="dashboard" element={<InternalDashboardPage />} />
        <Route path="planner" element={<PlannerPage />} />
        <Route path="ai" element={<AIAssistantPage />} />
        <Route path="inbox" element={<InboxPage />} />
        <Route path="my-tasks" element={<MyTasksPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="teams" element={<AdminSettingsPage />} />
        <Route path="timesheet" element={<ReportsPage />} />
        <Route path="customers" element={<AdminSettingsPage defaultTab="pending" />} />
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

      {/* 4. CLIENT COLLABORATION PORTAL EXPERIENCE */}
      <Route
        path="/client"
        element={
          <RequireClientAuth>
            <CustomerLayout />
          </RequireClientAuth>
        }
      >
        <Route index element={<Navigate to="/client/dashboard" replace />} />
        <Route path="dashboard" element={<CustomerDashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="deliverables" element={<CustomerDashboardPage />} />
        <Route path="documents" element={<CustomerDashboardPage />} />
      </Route>

      {/* 5. BACKWARD-COMPATIBLE WORKSPACE & PORTAL ALIASES */}
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Navigate to="/staff/dashboard" replace />} />
        <Route path="dashboard" element={<InternalDashboardPage />} />
        <Route path="planner" element={<PlannerPage />} />
        <Route path="ai" element={<AIAssistantPage />} />
        <Route path="inbox" element={<InboxPage />} />
        <Route path="my-tasks" element={<MyTasksPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="teams" element={<AdminSettingsPage />} />
        <Route path="timesheet" element={<ReportsPage />} />
        <Route path="customers" element={<AdminSettingsPage defaultTab="pending" />} />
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

      <Route path="/portal" element={<CustomerLayout />}>
        <Route index element={<Navigate to="/client/dashboard" replace />} />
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
