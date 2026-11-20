import process from 'node:process';
import { getDatabaseStatus } from '../../config/database.js';

export class HealthService {
  getLiveness() {
    return {
      status: 'UP',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      service: 'pixzora-api',
      version: '1.0.0',
    };
  }

  getReadiness() {
    const db = getDatabaseStatus();
    const isReady = db.isConnected;

    return {
      status: isReady ? 'UP' : 'DEGRADED',
      ready: isReady,
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      dependencies: {
        database: db,
      },
      system: {
        nodeVersion: process.version,
        memoryUsageMb: {
          rss: (process.memoryUsage().rss / 1024 / 1024).toFixed(2),
          heapTotal: (process.memoryUsage().heapTotal / 1024 / 1024).toFixed(2),
          heapUsed: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2),
        },
      },
    };
  }
}

export const healthService = new HealthService();
