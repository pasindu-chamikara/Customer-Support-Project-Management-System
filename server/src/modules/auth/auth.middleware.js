import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

export const extractToken = (req) => {
  if (req.cookies && req.cookies.pixzora_token) {
    return req.cookies.pixzora_token;
  }
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
};

export const optionalAuthenticate = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    req.user = decoded;
    next();
  } catch {
    req.user = null;
    next();
  }
};

export const authenticate = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return next(ApiError.unauthorized('Authentication required.', 'UNAUTHORIZED'));
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return next(ApiError.unauthorized('Invalid or expired session token.', 'INVALID_TOKEN'));
  }
};

export const requireStaff = (req, res, next) => {
  authenticate(req, res, () => {
    if (req.user?.userType !== 'INTERNAL') {
      return next(ApiError.forbidden('Access restricted to internal staff.', 'FORBIDDEN_STAFF_ONLY'));
    }
    next();
  });
};

export const requireClient = (req, res, next) => {
  authenticate(req, res, () => {
    if (req.user?.userType !== 'CUSTOMER') {
      return next(ApiError.forbidden('Access restricted to clients.', 'FORBIDDEN_CLIENT_ONLY'));
    }
    next();
  });
};
