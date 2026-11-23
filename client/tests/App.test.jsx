import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import App from '../src/App.jsx';

describe('Pixzora Public Website & Portal Navigation', () => {
  it('renders public website home with brand, headline and separate login CTAs', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );

    // Branding
    expect(screen.getAllByText(/Pixzora Labs/i).length).toBeGreaterThan(0);

    // Distinct Client Login & Staff Login actions in header
    expect(screen.getAllByText('Client Login').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Staff Login').length).toBeGreaterThanOrEqual(1);

    // Key Public Home Sections
    expect(screen.getAllByText(/Services/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Platform/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/How It Works/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Why Choose Pixzora Labs/i).length).toBeGreaterThanOrEqual(1);
  });
});
