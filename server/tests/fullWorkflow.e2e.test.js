import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { userService } from '../src/modules/users/user.service.js';

describe('Pixzora Full Platform End-to-End Workflow', () => {
  let app;
  let adminUser;
  let adminToken;
  let clientUser;
  let clientToken;
  let createdProjectId;

  beforeAll(async () => {
    app = createApp();

    // 1. Provision an authorized staff admin
    adminUser = await userService.createUser({
      firstName: 'Alex',
      lastName: 'Vance',
      email: 'alex.admin@internal.pixzora.com',
      password: 'AdminPassword123!',
      globalRole: 'SUPER_ADMIN',
      userType: 'INTERNAL',
      department: 'Executive',
    });
  });

  describe('Phase 1: System Health, Readiness & Conventional Diagnostics', () => {
    it('GET /api/v1/health returns live system uptime and status', async () => {
      const res = await request(app).get('/api/v1/health');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('UP');
      expect(res.body.data.uptimeSeconds).toBeDefined();
    });

    it('GET /api/v1/health/ready probes active subsystem dependencies', async () => {
      const res = await request(app).get('/api/v1/health/ready');
      expect([200, 503]).toContain(res.status);
      expect(res.body.data).toBeDefined();
      expect(res.body.data.dependencies).toBeDefined();
      expect(res.body.data.dependencies.database).toBeDefined();
    });

    it('returns standardized 404 for unmapped endpoint', async () => {
      const res = await request(app).get('/api/v1/unknown-endpoint-xyz');
      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
    });
  });

  describe('Phase 2: Client Registration, Pending Status Gate & Admin Approval', () => {
    const clientData = {
      firstName: 'Helena',
      lastName: 'Wayne',
      companyName: 'Wayne Enterprises',
      email: 'helena@waynecorp.org',
      password: 'ClientPassword123!',
    };

    it('Step 1: Public client registers and receives initial PENDING status', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register-client')
        .send(clientData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('PENDING');
      expect(res.body.data.user.userType).toBe('CUSTOMER');
      expect(res.body.data.user.email).toBe(clientData.email);

      clientUser = res.body.data.user;
    });

    it('Step 1b: Client registers without companyName and automatically assigns Pixzora Labs', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register-client')
        .send({
          firstName: 'Jonathan',
          lastName: 'Kent',
          email: `kent_${Date.now()}@example.com`,
          password: 'KentPassword123!',
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('PENDING');
      expect(res.body.data.user.companyName).toBe('Pixzora Labs');
      expect(res.body.data.user.userType).toBe('CUSTOMER');
    });

    it('Step 2: Unapproved client is blocked from logging in (ACCOUNT_PENDING)', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: clientData.email,
          password: clientData.password,
          portal: 'client',
        });

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('ACCOUNT_PENDING');
    });

    it('Step 3: Admin logs in via staff portal and obtains staff session', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'alex.admin@internal.pixzora.com',
          password: 'AdminPassword123!',
          portal: 'staff',
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.userType).toBe('INTERNAL');
      expect(res.body.data.token).toBeDefined();

      adminToken = res.body.data.token;
    });

    it('Step 4: Admin reviews pending customer queue and approves account', async () => {
      // Look up pending customers
      const queueRes = await request(app)
        .get('/api/v1/users?status=PENDING&userType=CUSTOMER')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(queueRes.status).toBe(200);
      const targetUser = queueRes.body.data.find((u) => u.email === clientData.email);
      expect(targetUser).toBeDefined();

      // Approve client account
      const approveRes = await request(app)
        .patch(`/api/v1/users/${targetUser.id || targetUser._id}/approve`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send();

      expect(approveRes.status).toBe(200);
      expect(approveRes.body.data.status).toBe('ACTIVE');
    });

    it('Step 4b: Admin approves client with custom selected role (CUSTOMER_ADMIN or DEVELOPER)', async () => {
      // 1. Register a second pending user
      const secondUserEmail = `role_select_${Date.now()}@example.com`;
      const regRes = await request(app)
        .post('/api/v1/auth/register-client')
        .send({
          firstName: 'SelectedRole',
          lastName: 'User',
          email: secondUserEmail,
          password: 'Password123!',
        });
      expect(regRes.status).toBe(201);
      const secondUserId = regRes.body.data.user.id || regRes.body.data.user._id;

      // 2. Admin approves and selects CUSTOMER_ADMIN role
      const approveRes = await request(app)
        .patch(`/api/v1/users/${secondUserId}/approve`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ globalRole: 'CUSTOMER_ADMIN' });

      expect(approveRes.status).toBe(200);
      expect(approveRes.body.data.status).toBe('ACTIVE');
      expect(approveRes.body.data.globalRole).toBe('CUSTOMER_ADMIN');
    });

    it('Step 5: Approved client logs in via client portal successfully', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: clientData.email,
          password: clientData.password,
          portal: 'client',
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(clientData.email);
      expect(res.body.data.user.status).toBe('ACTIVE');
      expect(res.body.data.token).toBeDefined();

      clientToken = res.body.data.token;
    });
  });

  describe('Phase 3: Cross-Portal Isolation & Session Validation', () => {
    it('Blocks approved client from accessing staff portal login', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'helena@waynecorp.org',
          password: 'ClientPassword123!',
          portal: 'staff',
        });

      expect(res.status).toBe(403);
      expect(res.body.error.code).toBe('PORTAL_ACCESS_DENIED');
    });

    it('Blocks staff member from accessing client portal login', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'alex.admin@internal.pixzora.com',
          password: 'AdminPassword123!',
          portal: 'client',
        });

      expect(res.status).toBe(403);
      expect(res.body.error.code).toBe('PORTAL_ACCESS_DENIED');
    });

    it('Verifies active session identity via /api/v1/auth/me', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${clientToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.user.email).toBe('helena@waynecorp.org');
      expect(res.body.data.user.userType).toBe('CUSTOMER');
    });
  });

  describe('Phase 4: Project Management & Workspace Hierarchy Workflow', () => {
    it('Creates a new project within Pixzora Platform', async () => {
      const res = await request(app)
        .post('/api/v1/projects')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Wayne Secure Cloud Infrastructure',
          key: 'WSCI',
          description: 'High-availability zero-trust platform deployment',
          category: 'Software Engineering',
          customerName: 'Wayne Enterprises',
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Wayne Secure Cloud Infrastructure');
      expect(res.body.data.key).toBe('WSCI');

      createdProjectId = res.body.data.id || res.body.data._id;
    });

    it('Retrieves created project by ID', async () => {
      const res = await request(app)
        .get(`/api/v1/projects/${createdProjectId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.key).toBe('WSCI');
      expect(res.body.data.status).toBe('ACTIVE');
    });

    it('Retrieves ClickUp-inspired workspace hierarchy (Workspace -> Space -> Folder -> List)', async () => {
      const res = await request(app)
        .get('/api/v1/workspaces/ws_primary/hierarchy')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.workspace).toBeDefined();
      expect(res.body.data.spaces).toBeInstanceOf(Array);
      expect(res.body.data.spaces.length).toBeGreaterThan(0);

      // Verify hierarchical nesting
      const engSpace = res.body.data.spaces[0];
      expect(engSpace.folders).toBeDefined();
    });
  });

  describe('Phase 5: Admin-Controlled Staff Account Provisioning & Access Control', () => {
    const newStaffData = {
      firstName: 'Marcus',
      lastName: 'Brody',
      email: `marcus.dev_${Date.now()}@internal.pixzora.com`,
      password: 'SecureStaffPassword2026!',
      globalRole: 'DEVELOPER',
      department: 'Engineering',
      userType: 'INTERNAL',
    };

    let developerToken;

    it('Admin creates staff account by entering email, password and role', async () => {
      const res = await request(app)
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newStaffData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe(newStaffData.email.toLowerCase());
      expect(res.body.data.globalRole).toBe('DEVELOPER');
      expect(res.body.data.userType).toBe('INTERNAL');
      expect(res.body.data.password).toBeUndefined();
      expect(res.body.data.passwordHash).toBeUndefined();
    });

    it('Staff member logs in using the exact credentials created by the Admin', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: newStaffData.email,
          password: newStaffData.password,
          portal: 'staff',
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(newStaffData.email.toLowerCase());
      expect(res.body.data.user.globalRole).toBe('DEVELOPER');
      expect(res.body.data.user.userType).toBe('INTERNAL');
      expect(res.body.data.token).toBeDefined();

      developerToken = res.body.data.token;
    });

    it('Non-admin staff member is blocked from creating additional staff accounts (403 FORBIDDEN_ADMIN_ONLY)', async () => {
      const unauthorizedAttempt = {
        firstName: 'Rogue',
        lastName: 'Member',
        email: `rogue_${Date.now()}@internal.pixzora.com`,
        password: 'RoguePassword123!',
        globalRole: 'DEVELOPER',
      };

      const res = await request(app)
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${developerToken}`)
        .send(unauthorizedAttempt);

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.error.code).toBe('FORBIDDEN_ADMIN_ONLY');
    });

    it('Clients are blocked from creating staff accounts (403 FORBIDDEN_ADMIN_ONLY)', async () => {
      const res = await request(app)
        .post('/api/v1/users')
        .set('Authorization', `Bearer ${clientToken}`)
        .send({
          firstName: 'ClientTryingStaff',
          email: `client_try_${Date.now()}@internal.pixzora.com`,
          password: 'Password123!',
          globalRole: 'ADMIN',
        });

      expect(res.status).toBe(403);
      expect(res.body.error.code).toBe('FORBIDDEN_ADMIN_ONLY');
    });
  });

  describe('Phase 6: Staff RBAC & Session Termination', () => {
    it('Updates staff member role dynamically', async () => {
      const updateRes = await request(app)
        .patch(`/api/v1/users/${adminUser.id || adminUser._id}/role`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ globalRole: 'PROJECT_MANAGER' });

      expect(updateRes.status).toBe(200);
      expect(updateRes.body.data.globalRole).toBe('PROJECT_MANAGER');
    });

    it('Logs out and clears session cookie', async () => {
      const res = await request(app).post('/api/v1/auth/logout').send();
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});
