import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import App from '../src/App.jsx';

describe('Pixzora Frontend Application Routing', () => {
  it('renders without crashing and mounts the application shell', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );

    // Should render PIXZORA branding
    expect(screen.getAllByText(/PIXZORA/i).length).toBeGreaterThan(0);
  });
});
