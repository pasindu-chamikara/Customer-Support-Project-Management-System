import { ZodError } from 'zod';
import { ApiError } from '../utils/apiError.js';
import { sendError } from '../utils/apiResponse.js';
import { logger } from '../config/logger.js';
import { env } from '../config/env.js';

export const errorHandler = (err, req, res, next) => {
  const correlationId = req.correlationId;

  // 1. Handled Domain ApiError
  if (err instanceof ApiError) {
    if (err.statusCode >= 500) {
      logger.error(`[${err.code}] ${err.message}`, { correlationId, stack: err.stack, details: err.details });
    } else {
      logger.warn(`[${err.code}] ${err.message}`, { correlationId, details: err.details, path: req.originalUrl });
    }
    return sendError(res, {
      statusCode: err.statusCode,
      message: err.message,
      code: err.code,
      details: err.details,
    });
  }

  // 2. Zod Validation Error
  if (err instanceof ZodError) {
    const formattedDetails = err.errors.map((e) => ({
      path: e.path.join('.'),
      message: e.message,
      code: e.code,
    }));
    logger.warn('Request validation failure:', { correlationId, details: formattedDetails });
    return sendError(res, {
      statusCode: 400,
      message: 'Request payload validation failed',
      code: 'VALIDATION_ERROR',
      details: formattedDetails,
    });
  }

  // 3. Mongoose Cast / Validation Errors
  if (err.name === 'CastError') {
    return sendError(res, {
      statusCode: 400,
      message: `Invalid identifier format for field '${err.path}'`,
      code: 'INVALID_IDENTIFIER',
    });
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => ({
      path: e.path,
      message: e.message,
    }));
    return sendError(res, {
      statusCode: 400,
      message: 'Database schema validation error',
      code: 'SCHEMA_VALIDATION_ERROR',
      details,
    });
  }

  // 4. Duplicate Key Error (MongoDB E11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'resource';
    return sendError(res, {
      statusCode: 409,
      message: `A record with this ${field} already exists.`,
      code: 'DUPLICATE_KEY_CONFLICT',
      details: err.keyValue,
    });
  }

  // 5. Unhandled Generic Server Error
  logger.error('Unhandled system exception:', {
    correlationId,
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  const message = env.NODE_ENV === 'production'
    ? 'An unexpected internal server error occurred.'
    : err.message || 'Internal Server Error';

  return sendError(res, {
    statusCode: 500,
    message,
    code: 'INTERNAL_SERVER_ERROR',
    details: env.NODE_ENV === 'development' ? [{ stack: err.stack }] : [],
  });
};
