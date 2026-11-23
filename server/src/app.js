import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { env } from './config/env.js';
import { correlationIdMiddleware } from './middlewares/correlationId.js';
import { notFoundHandler } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

// Route imports
import { authRoutes } from './modules/auth/auth.routes.js';
import { healthRoutes } from './modules/health/health.routes.js';
import { projectRoutes } from './modules/projects/project.routes.js';
import { roleRoutes } from './modules/roles/roles.routes.js';
import { userRoutes } from './modules/users/user.routes.js';
import { workspaceRoutes } from './modules/workspaces/workspace.routes.js';

export const createApp = (extraMiddleware = null) => {
  const app = express();

  // 1. Security & Core Middlewares
  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
        if (!origin) return callback(null, true);
        if (origin === env.CLIENT_URL || env.NODE_ENV === 'development') {
          return callback(null, true);
        }
        return callback(new Error('CORS policy: Not allowed by Access-Control-Allow-Origin'));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Correlation-Id', 'X-Requested-With'],
    })
  );

  app.use(cookieParser(env.COOKIE_SECRET));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(correlationIdMiddleware);

  // 2. HTTP Request Logging (excluding tests)
  if (env.NODE_ENV !== 'test') {
    app.use(
      morgan(':date[iso] :method :url :status :response-time ms - :res[content-length]', {
        skip: (req) => req.url.startsWith('/api/v1/health'),
      })
    );
  }

  // 3. Global Rate Limiting
  const globalLimiter = rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max: env.RATE_LIMIT_MAX_REQUESTS,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      statusCode: 429,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests from this IP. Please try again later.',
        details: [],
      },
    },
  });
  app.use(globalLimiter);

  // 4. API Domain Routes
  const apiRouter = express.Router();
  apiRouter.use('/auth', authRoutes);
  apiRouter.use('/health', healthRoutes);
  apiRouter.use('/projects', projectRoutes);
  apiRouter.use('/roles', roleRoutes);
  apiRouter.use('/users', userRoutes);
  apiRouter.use('/workspaces', workspaceRoutes);

  app.use(env.API_PREFIX, apiRouter);

  // Extra middleware for testing if provided
  if (extraMiddleware) {
    app.use(extraMiddleware);
  }

  // 5. 404 & Central Error Handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
