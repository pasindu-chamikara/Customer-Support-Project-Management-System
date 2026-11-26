import { describe, it, expect, beforeEach, beforeAll, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';
import { useAuthStore } from '../src/stores/authStore.js';
import { ApiClient } from '../src/services/apiClient.js';

describe('Pixzora Full Frontend Workflow Test Suite', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  });
  describe('Workflow 1: Public Website & Contact Inquiry Journey', () => {
    it('renders the Dribbble-style SaaS hero with luminous wave and metric counters', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      );

      // 1. Hero headline & badge
      expect(screen.getByText(/Trusted by 10,000\+ modern teams worldwide/i)).toBeInTheDocument();
      expect(screen.getByText(/Future Today/i)).toBeInTheDocument();

      // 2. Metrics counter
      expect(screen.getByText('2.5M+')).toBeInTheDocument();
      expect(screen.getByText('99.9%')).toBeInTheDocument();
      expect(screen.getByText('24/7')).toBeInTheDocument();

      // 3. Separate portal access actions
      expect(screen.getAllByText('Client Login').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Staff Login').length).toBeGreaterThanOrEqual(1);

      // 4. Partner ecosystem pills
      expect(screen.getByText('Microsoft')).toBeInTheDocument();
      expect(screen.getByText('Google')).toBeInTheDocument();
    });

    it('submits an engineering scope inquiry through the Contact Desk', async () => {
      render(
        <MemoryRouter initialEntries={['/contact']}>
          <App />
        </MemoryRouter>
      );

      expect(screen.getByText('Contact Our Engineering Desk')).toBeInTheDocument();

      // Fill in contact form fields
      fireEvent.change(screen.getByPlaceholderText('Jane Doe'), {
        target: { value: 'Bruce Wayne' },
      });
      fireEvent.change(screen.getByPlaceholderText('jane@company.com'), {
        target: { value: 'bruce@wayne.com' },
      });
      fireEvent.change(screen.getByPlaceholderText('Acme Innovations'), {
        target: { value: 'Wayne Enterprises' },
      });
      fireEvent.change(
        screen.getByPlaceholderText(/Tell us about your project requirements/i),
        {
          target: { value: 'We need enterprise cloud infrastructure architecture and warranty support.' },
        }
      );

      // Submit form
      fireEvent.click(screen.getByText('Send Inquiry'));

      // Confirm success screen
      await waitFor(() => {
        expect(screen.getByText('Message Received')).toBeInTheDocument();
      });
    });
  });

  describe('Workflow 2: Client Self-Registration & Pending Approval Gate', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    });

    it('renders client registration form with enterprise governance notice', () => {
      render(
        <MemoryRouter initialEntries={['/client/register']}>
          <App />
        </MemoryRouter>
      );

      expect(screen.getByText('Create Client Account')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('jane@company.com')).toBeInTheDocument();
      expect(screen.getByText(/Governance Notice:/i)).toBeInTheDocument();
      expect(screen.getByText('Submit Client Application')).toBeInTheDocument();
    });

    it('renders the Pending Approval status screen for submitted client accounts', () => {
      render(
        <MemoryRouter
          initialEntries={[
            {
              pathname: '/client/pending-approval',
              state: { email: 'client@partner.com', companyName: 'Partner Corp' },
            },
          ]}
        >
          <App />
        </MemoryRouter>
      );

      expect(screen.getByText('Registration Under Review')).toBeInTheDocument();
      expect(screen.getByText(/Administrator Verification Required/i)).toBeInTheDocument();
      expect(screen.getByText(/client@partner.com/i)).toBeInTheDocument();
    });

    it('submits client registration with auto-fill sample and navigates to pending approval', async () => {
      vi.spyOn(ApiClient, 'post').mockResolvedValueOnce({
        success: true,
        statusCode: 201,
        message: 'Registration submitted successfully. Your account is pending administrator approval.',
        data: {
          message: 'Registration submitted successfully. Your account is pending administrator approval.',
          status: 'PENDING',
          user: {
            id: 'usr_mock_auto_999',
            email: 'client8888@example.com',
            firstName: 'Partner',
            lastName: 'Client8888',
            companyName: 'Pixzora Labs',
            status: 'PENDING',
            userType: 'CUSTOMER',
          },
        },
      });

      render(
        <MemoryRouter initialEntries={['/client/register']}>
          <App />
        </MemoryRouter>
      );

      // 1. Verify Auto-Fill button is present and click it
      const autoFillBtn = screen.getByText(/Auto-Fill Sample Application/i);
      expect(autoFillBtn).toBeInTheDocument();
      fireEvent.click(autoFillBtn);

      // 2. Submit form
      const submitBtn = screen.getByText('Submit Client Application');
      fireEvent.click(submitBtn);

      // 3. Verifies navigation to Pending Approval screen
      await waitFor(() => {
        expect(screen.getByText('Registration Under Review')).toBeInTheDocument();
        expect(screen.getByText(/Administrator Verification Required/i)).toBeInTheDocument();
      });
    });
  });

  describe('Workflow 3: Staff Workspace & ClickUp-Inspired AppShell', () => {
    beforeEach(() => {
      // Mock authenticated internal staff user
      useAuthStore.setState({
        user: {
          id: 'usr_staff_01',
          email: 'staff.dev@pixzora.com',
          firstName: 'Morgan',
          lastName: 'Freeman',
          userType: 'INTERNAL',
          globalRole: 'DEVELOPER',
        },
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('mounts ClickUp-inspired workspace with primary 16 destinations', () => {
      render(
        <MemoryRouter initialEntries={['/staff/dashboard']}>
          <App />
        </MemoryRouter>
      );

      // Primary sidebar brand
      expect(screen.getAllByText(/PIXZORA/i).length).toBeGreaterThan(0);

      // Core ClickUp destinations
      expect(screen.getAllByText('Home').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Planner').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('AI Assistant').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Inbox').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('My Tasks').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Projects').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Teams').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Support SLA').length).toBeGreaterThanOrEqual(1);
    });

    it('renders admin roles panel with Pending Client Approvals queue', async () => {
      render(
        <MemoryRouter initialEntries={['/staff/teams']}>
          <App />
        </MemoryRouter>
      );

      // Header
      expect(screen.getByText('Staff Roles & RBAC Governance')).toBeInTheDocument();

      // Pending Client Approvals tab exists
      const pendingTab = screen.getByText('Pending Client Approvals');
      expect(pendingTab).toBeInTheDocument();

      // Click tab
      fireEvent.click(pendingTab);

      // Queue description exists
      await waitFor(() => {
        expect(screen.getByText(/Customer Portal Governance Queue:/i)).toBeInTheDocument();
      });
    });
  });

  describe('Workflow 4: Client Collaboration Portal', () => {
    beforeEach(() => {
      // Mock authenticated active client user
      useAuthStore.setState({
        user: {
          id: 'usr_client_01',
          email: 'client@globalcorp.com',
          firstName: 'Diana',
          lastName: 'Prince',
          companyName: 'Global Corp',
          userType: 'CUSTOMER',
          globalRole: 'CUSTOMER_OWNER',
          status: 'ACTIVE',
        },
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('renders customer layout and authorized project workspace', () => {
      render(
        <MemoryRouter initialEntries={['/client/dashboard']}>
          <App />
        </MemoryRouter>
      );

      // Verified customer portal banner
      expect(screen.getByText(/Verified Client Portal/i)).toBeInTheDocument();
      expect(screen.getByText('Welcome to your Project Workspace')).toBeInTheDocument();

      // Client navigation items
      expect(screen.getByText('Client Overview')).toBeInTheDocument();
      expect(screen.getByText('Authorised Projects')).toBeInTheDocument();
      expect(screen.getByText('Support & Tickets')).toBeInTheDocument();
      expect(screen.getByText('Deliverables & Sign-Offs')).toBeInTheDocument();
      expect(screen.getByText('Shared Documents')).toBeInTheDocument();
    });
  });
});
