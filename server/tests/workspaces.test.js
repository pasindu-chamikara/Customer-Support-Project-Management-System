import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

describe('Workspace & Hierarchy API Endpoints', () => {
  const app = createApp();

  it('GET /api/v1/workspaces returns all available workspaces', async () => {
    const res = await request(app).get('/api/v1/workspaces');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });

  it('GET /api/v1/workspaces/:workspaceId/hierarchy returns nested spaces, folders, and lists', async () => {
    const res = await request(app).get('/api/v1/workspaces/ws_primary/hierarchy');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.workspace).toBeDefined();
    expect(Array.isArray(res.body.data.spaces)).toBe(true);

    const space = res.body.data.spaces[0];
    expect(space).toBeDefined();
    expect(Array.isArray(space.folders)).toBe(true);
    expect(Array.isArray(space.directLists)).toBe(true);
  });

  it('POST /api/v1/workspaces/spaces creates a new space in workspace', async () => {
    const newSpace = {
      workspaceId: 'ws_primary',
      name: 'Mobile Core Engineering',
      icon: 'Smartphone',
      color: '#3b82f6',
    };

    const res = await request(app).post('/api/v1/workspaces/spaces').send(newSpace);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(newSpace.name);
  });

  it('POST /api/v1/workspaces/lists creates a new list in space', async () => {
    const newList = {
      spaceId: 'sp_engineering',
      name: 'Q4 Release Backlog',
      color: '#10b981',
    };

    const res = await request(app).post('/api/v1/workspaces/lists').send(newList);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe(newList.name);
  });
});
