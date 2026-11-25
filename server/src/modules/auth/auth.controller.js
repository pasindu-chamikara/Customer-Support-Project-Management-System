import { authService } from './auth.service.js';
import { sendSuccess, sendCreated } from '../../utils/apiResponse.js';
import { env } from '../../config/env.js';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  portal: z.enum(['staff', 'client', 'auto']).optional().default('auto'),
});

const registerClientSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional().default(''),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  companyName: z.string().min(1, 'Company name is required'),
});

export class AuthController {
  login = async (req, res, next) => {
    try {
      const validated = loginSchema.parse(req.body);
      const { token, user } = await authService.login(validated);

      res.cookie('pixzora_token', token, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return sendSuccess(res, {
        statusCode: 200,
        message: 'Authentication successful',
        data: { user, token },
      });
    } catch (err) {
      next(err);
    }
  };

  registerClient = async (req, res, next) => {
    try {
      const validated = registerClientSchema.parse(req.body);
      const result = await authService.registerClient(validated);
      return sendCreated(res, {
        message: result.message,
        data: result,
      });
    } catch (err) {
      next(err);
    }
  };

  logout = async (req, res, next) => {
    try {
      res.clearCookie('pixzora_token', {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
      });
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Logged out successfully',
        data: null,
      });
    } catch (err) {
      next(err);
    }
  };

  me = async (req, res, next) => {
    try {
      if (!req.user) {
        return sendSuccess(res, {
          statusCode: 200,
          message: 'Not authenticated',
          data: { user: null },
        });
      }
      const user = await authService.getCurrentUser(req.user.sub || req.user.id || req.user._id);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Current user session retrieved',
        data: { user },
      });
    } catch (err) {
      next(err);
    }
  };
}

export const authController = new AuthController();
