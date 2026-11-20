import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { createApp } from '../src/app.js';
import { ApiError } from '../src/utils/apiError.js';
import { z } from 'zod';

describe('Central Error Handling Middleware', () => {
  it('returns standard 404 envelope when route does not exist', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/non-existent-endpoint');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.statusCode).toBe(404);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
    expect(res.headers['x-correlation-id']).toBeDefined();
  });

  it('formats custom ApiError into structured JSON envelope', async () => {
    const extraRouter = express.Router();
    extraRouter.get('/test-forbidden', (req, res, next) => {
      next(ApiError.forbidden('Custom forbidden error', 'FORBIDDEN_ACTION', [{ field: 'permission' }]));
    });

    const app = createApp(extraRouter);
    const res = await request(app).get('/test-forbidden');
    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('FORBIDDEN_ACTION');
    expect(res.body.error.message).toBe('Custom forbidden error');
    expect(res.body.error.details).toEqual([{ field: 'permission' }]);
  });
});
