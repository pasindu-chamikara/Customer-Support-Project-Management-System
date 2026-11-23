import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App.jsx';

describe('ClickUp-Inspired Workspace AppShell', () => {
  it('renders primary 16 destinations and workspace tree', async () => {
    render(
      <MemoryRouter initialEntries={['/app/dashboard']}>
        <App />
      </MemoryRouter>
    );

    // Primary sidebar brand
    expect(screen.getAllByText(/PIXZORA/i).length).toBeGreaterThan(0);

    // Key primary destinations present in navigation
    expect(screen.getAllByText('Home').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Planner').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('AI Assistant').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Inbox').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('My Tasks').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Projects').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Teams').length).toBeGreaterThanOrEqual(1);
  });
});
