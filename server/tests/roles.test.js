import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('Roles and User Role Assignment API', () => {
  const app = createApp();

  it('GET /api/v1/roles returns all system roles', async () => {
    const res = await request(app).get('/api/v1/roles');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);

    const roleCodes = res.body.data.map((r) => r.code);
    expect(roleCodes).toContain('DEVELOPER');
    expect(roleCodes).toContain('QA_ENGINEER');
    expect(roleCodes).toContain('PROJECT_MANAGER');
    expect(roleCodes).toContain('ADMIN');
    expect(roleCodes).toContain('SUPER_ADMIN');
  });

  it('POST /api/v1/users and PATCH /api/v1/users/:id/role updates role dynamically', async () => {
    // 1. Create a user with DEVELOPER role
    const newUser = {
      firstName: 'Test',
      lastName: 'Engineer',
      email: `engineer_${Date.now()}@example.com`,
      globalRole: 'DEVELOPER',
      department: 'Engineering',
    };

    const createRes = await request(app).post('/api/v1/users').send(newUser);
    expect(createRes.status).toBe(201);
    expect(createRes.body.data.globalRole).toBe('DEVELOPER');

    const userId = createRes.body.data.id || createRes.body.data._id;

    // 2. Admin panel updates role to QA_ENGINEER
    const patchRes = await request(app)
      .patch(`/api/v1/users/${userId}/role`)
      .send({ globalRole: 'QA_ENGINEER' });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.globalRole).toBe('QA_ENGINEER');

    // 3. Admin panel updates role to PROJECT_MANAGER
    const pmRes = await request(app)
      .patch(`/api/v1/users/${userId}/role`)
      .send({ globalRole: 'PROJECT_MANAGER' });

    expect(pmRes.status).toBe(200);
    expect(pmRes.body.data.globalRole).toBe('PROJECT_MANAGER');
  });

  it('PATCH /api/v1/users/:id/role rejects invalid role', async () => {
    const res = await request(app)
      .patch('/api/v1/users/usr_test/role')
      .send({ globalRole: 'INVALID_ROLE_XYZ' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
