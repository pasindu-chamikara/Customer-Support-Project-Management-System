import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';

describe('Staff & Client Portal Authentication Experiences', () => {
  it('renders Staff Login page with authorized personnel guidance', () => {
    render(
      <MemoryRouter initialEntries={['/staff/login']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText('Staff Authentication')).toBeInTheDocument();
    expect(screen.getByText(/Authorized engineering, design, management/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('name@internal.pixzora.com')).toBeInTheDocument();
    expect(screen.getByText(/Staff accounts are created exclusively by Administrators\. Self-registration is disabled\./i)).toBeInTheDocument();
    expect(screen.queryByText(/Register for Portal Access/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Show password/i })).toBeInTheDocument();
  });

  it('renders Client Login page with client portal guidance and register link', () => {
    render(
      <MemoryRouter initialEntries={['/client/login']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText('Client Portal Sign In')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('name@company.com')).toBeInTheDocument();
    expect(screen.getByText(/Register for Portal Access/i)).toBeInTheDocument();
  });

  it('renders Client Registration page with required enterprise fields', () => {
    render(
      <MemoryRouter initialEntries={['/client/register']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText('Create Client Account')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('jane@company.com')).toBeInTheDocument();
    expect(screen.getByText(/Governance Notice:/i)).toBeInTheDocument();
  });
});
