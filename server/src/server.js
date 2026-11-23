import http from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

const startServer = async () => {
  try {
    // 1. Establish Database Connection (with resilient background retry)
    try {
      await connectDatabase();
    } catch (dbErr) {
      logger.warn(`Initial MongoDB connection failed (${dbErr.message}). API server starting in DEGRADED mode and will auto-reconnect.`);
      const retryInterval = setInterval(async () => {
        try {
          await connectDatabase();
          clearInterval(retryInterval);
        } catch (_) {
          // Keep retrying quietly in background
        }
      }, 5000);
      retryInterval.unref();
    }

    // 2. Initialize Express Application
    const app = createApp();
    const server = http.createServer(app);

    // 3. Start Listening
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        logger.error(`Port ${env.PORT} is already in use by another process. Kill the process running on port ${env.PORT} or set PORT=5001 in .env.`);
      } else {
        logger.error('HTTP server encountered an error:', { error: err.message });
      }
      process.exit(1);
    });

    server.listen(env.PORT, env.HOST, () => {
      logger.info(`Pixzora API Server listening on http://${env.HOST}:${env.PORT}${env.API_PREFIX} [${env.NODE_ENV}]`);
    });

    // 4. Graceful Shutdown Handlers
    const shutdown = async (signal) => {
      logger.info(`Received ${signal}. Gracefully shutting down Pixzora server...`);
      server.close(async () => {
        logger.info('HTTP server closed.');
        await disconnectDatabase();
        process.exit(0);
      });

      // Force shutdown after 10 seconds if hanging
      setTimeout(() => {
        logger.error('Forced shutdown due to timeout.');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    logger.error('Fatal server startup failure:', { error: error.message, stack: error.stack });
    process.exit(1);
  }
};

startServer();
