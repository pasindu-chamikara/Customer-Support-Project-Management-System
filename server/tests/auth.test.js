import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { userService } from '../src/modules/users/user.service.js';

describe('Auth & Portal Isolation Module', () => {
  let app;

  beforeAll(async () => {
    app = createApp();

    // Create a staff member for test
    await userService.createUser({
      firstName: 'Engineering',
      lastName: 'Lead',
      email: 'lead.staff@internal.pixzora.com',
      password: 'StaffPassword123!',
      globalRole: 'TEAM_LEAD',
      userType: 'INTERNAL',
      department: 'Engineering',
    });
  });

  it('allows client registration with initial PENDING status', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register-client')
      .send({
        firstName: 'Sarah',
        lastName: 'Connor',
        email: 'sarah@cyberdyne.org',
        password: 'ClientPassword123!',
        companyName: 'Cyberdyne Systems',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('PENDING');
    expect(res.body.data.user.userType).toBe('CUSTOMER');
    expect(res.body.data.user.email).toBe('sarah@cyberdyne.org');
  });

  it('prevents pending client from logging in', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'sarah@cyberdyne.org',
        password: 'ClientPassword123!',
        portal: 'client',
      });

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('ACCOUNT_PENDING');
  });

  it('allows administrator to approve pending customer', async () => {
    // Look up registered user
    const usersRes = await request(app).get('/api/v1/users?status=PENDING&userType=CUSTOMER');
    expect(usersRes.status).toBe(200);
    const pendingUser = usersRes.body.data.find((u) => u.email === 'sarah@cyberdyne.org');
    expect(pendingUser).toBeDefined();

    const approveRes = await request(app)
      .patch(`/api/v1/users/${pendingUser.id || pendingUser._id}/approve`)
      .send();

    expect(approveRes.status).toBe(200);
    expect(approveRes.body.data.status).toBe('ACTIVE');
  });

  it('allows approved customer to log into client portal', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'sarah@cyberdyne.org',
        password: 'ClientPassword123!',
        portal: 'client',
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe('sarah@cyberdyne.org');
    expect(res.body.data.token).toBeDefined();

    // Check Set-Cookie header contains pixzora_token
    const cookies = res.headers['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies.some((c) => c.includes('pixzora_token='))).toBe(true);
  });

  it('blocks customer from logging into staff portal', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'sarah@cyberdyne.org',
        password: 'ClientPassword123!',
        portal: 'staff',
      });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('PORTAL_ACCESS_DENIED');
  });

  it('allows staff to log into staff portal', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'lead.staff@internal.pixzora.com',
        password: 'StaffPassword123!',
        portal: 'staff',
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.userType).toBe('INTERNAL');
  });

  it('blocks staff from logging into client portal', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'lead.staff@internal.pixzora.com',
        password: 'StaffPassword123!',
        portal: 'client',
      });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('PORTAL_ACCESS_DENIED');
  });

  it('returns current session profile on /api/v1/auth/me with bearer token', async () => {
    // First login
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'lead.staff@internal.pixzora.com',
        password: 'StaffPassword123!',
        portal: 'staff',
      });

    const token = loginRes.body.data.token;

    const meRes = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user).toBeDefined();
    expect(meRes.body.data.user.email).toBe('lead.staff@internal.pixzora.com');
  });

  it('clears session cookie on logout', async () => {
    const res = await request(app).post('/api/v1/auth/logout').send();
    expect(res.status).toBe(200);
    const cookies = res.headers['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies.some((c) => c.includes('pixzora_token=;'))).toBe(true);
  });
});
