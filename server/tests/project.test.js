import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('Project API Endpoints (/api/v1/projects)', () => {
  const app = createApp();

  it('GET /api/v1/projects returns an array', async () => {
    const res = await request(app).get('/api/v1/projects');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('POST /api/v1/projects creates a new project successfully', async () => {
    const key = `PRJ${Math.floor(Math.random() * 1000)}`;
    const newProject = {
      name: 'Omnichannel Support Desk',
      key,
      customerName: 'Enterprise Client',
      projectManager: 'Lead Engineer',
      status: 'PLANNING',
      description: 'Zendesk and WhatsApp customer support automation.',
    };

    const res = await request(app).post('/api/v1/projects').send(newProject);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(newProject.name);
    expect(res.body.data.key).toBe(key);
  });

  it('POST /api/v1/projects rejects duplicate project key with 409', async () => {
    const key = `DUP${Math.floor(Math.random() * 1000)}`;
    const project = {
      name: 'Original Project',
      key,
    };

    // First creation
    await request(app).post('/api/v1/projects').send(project);

    // Second creation with same key
    const res = await request(app).post('/api/v1/projects').send({
      name: 'Duplicate Project',
      key,
    });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('DUPLICATE_PROJECT_KEY');
  });

  it('POST /api/v1/projects validates required fields with 400', async () => {
    const invalid = {
      description: 'Missing name and key',
    };

    const res = await request(app).post('/api/v1/projects').send(invalid);

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
