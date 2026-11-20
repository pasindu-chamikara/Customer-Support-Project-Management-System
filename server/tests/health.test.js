import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('Health Check API Endpoints', () => {
  const app = createApp();

  it('GET /api/v1/health returns 200 with service UP status', async () => {
    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('UP');
    expect(res.body.data.service).toBe('pixzora-api');
    expect(res.body.data.uptimeSeconds).toBeGreaterThanOrEqual(0);
    expect(res.headers['x-correlation-id']).toBeDefined();
  });

  it('GET /api/v1/health/ready returns status and dependency reports', async () => {
    const res = await request(app).get('/api/v1/health/ready');

    // Without an active database connection in test mock, returns 503 DEGRADED or 200 UP
    expect([200, 503]).toContain(res.status);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.dependencies).toBeDefined();
    expect(res.body.data.dependencies.database).toBeDefined();
  });
});
