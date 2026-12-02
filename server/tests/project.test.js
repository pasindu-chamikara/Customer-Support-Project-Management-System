import { describe, it, expect } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/app.js';
import { env } from '../src/config/env.js';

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

  it('blocks non-PM/non-admin (e.g. DEVELOPER) from creating or deleting projects', async () => {
    const devToken = jwt.sign(
      { sub: 'usr_dev_test', email: 'dev@pixzora.com', globalRole: 'DEVELOPER', userType: 'INTERNAL' },
      env.JWT_ACCESS_SECRET,
      { expiresIn: '1h' }
    );

    const createRes = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${devToken}`)
      .send({ name: 'Unauthorized Project', key: `UN${Math.floor(Math.random() * 90 + 10)}` });

    expect(createRes.status).toBe(403);
    expect(createRes.body.error.code).toBe('FORBIDDEN_PM_OR_ADMIN_ONLY');

    const delRes = await request(app)
      .delete('/api/v1/projects/any_id')
      .set('Authorization', `Bearer ${devToken}`);

    expect(delRes.status).toBe(403);
    expect(delRes.body.error.code).toBe('FORBIDDEN_PM_OR_ADMIN_ONLY');
  });

  it('allows PROJECT_MANAGER to create and delete a project', async () => {
    const pmToken = jwt.sign(
      { sub: 'usr_pm_test', email: 'pm@pixzora.com', globalRole: 'PROJECT_MANAGER', userType: 'INTERNAL' },
      env.JWT_ACCESS_SECRET,
      { expiresIn: '1h' }
    );

    const key = `PM${Math.floor(Math.random() * 900 + 100)}`;
    const createRes = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${pmToken}`)
      .send({ name: 'PM Managed Project', key });

    expect(createRes.status).toBe(201);
    const projectId = createRes.body.data.id || createRes.body.data._id;

    const delRes = await request(app)
      .delete(`/api/v1/projects/${projectId}`)
      .set('Authorization', `Bearer ${pmToken}`);

    expect(delRes.status).toBe(200);
    expect(delRes.body.success).toBe(true);
  });
});
