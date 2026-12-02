import { userService } from './user.service.js';
import { sendSuccess, sendCreated } from '../../utils/apiResponse.js';
import { ApiError } from '../../utils/apiError.js';
import { z } from 'zod';

const inviteUserSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional().default(''),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long').optional(),
  globalRole: z.string().min(1, 'Role selection is required'),
  department: z.string().optional().default('Engineering'),
  companyName: z.string().optional().default('Pixzora Labs'),
  userType: z.enum(['INTERNAL', 'CUSTOMER']).optional().default('INTERNAL'),
});

const updateRoleSchema = z.object({
  globalRole: z.string().min(1, 'Role selection is required'),
});

const approveUserSchema = z.object({
  globalRole: z.string().optional(),
});

export class UserController {
  getAll = async (req, res, next) => {
    try {
      const { search, role, status, userType } = req.query;
      const users = await userService.getAllUsers({ search, role, status, userType });
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Users retrieved successfully',
        data: users,
      });
    } catch (err) {
      next(err);
    }
  };

  create = async (req, res, next) => {
    try {
      // Access Control: Only ADMIN, SUPER_ADMIN, or PROJECT_MANAGER can create team/staff accounts
      if (req.user && !['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'].includes(req.user.globalRole)) {
        throw ApiError.forbidden('Only administrators and project managers have permission to create team accounts.', 'FORBIDDEN_ADMIN_ONLY');
      }

      const validated = inviteUserSchema.parse(req.body);
      const user = await userService.createUser(validated);
      return sendCreated(res, {
        message: 'Staff account created successfully',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  updateRole = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { globalRole } = updateRoleSchema.parse(req.body);
      const user = await userService.updateUserRole(id, globalRole);
      return sendSuccess(res, {
        statusCode: 200,
        message: `User role updated to ${globalRole} successfully`,
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  approve = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { globalRole } = approveUserSchema.parse(req.body || {});
      const adminId = req.user?.sub || req.user?.id || null;
      const user = await userService.approveUser(id, adminId, globalRole);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Customer account approved successfully',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  reject = async (req, res, next) => {
    try {
      const { id } = req.params;
      const user = await userService.rejectUser(id);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Customer account status updated to suspended',
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  delete = async (req, res, next) => {
    try {
      if (req.user && !['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'].includes(req.user.globalRole)) {
        throw ApiError.forbidden('Only administrators and project managers have permission to delete team accounts.', 'FORBIDDEN_ADMIN_ONLY');
      }
      const { id } = req.params;
      const deleted = await userService.deleteUser(id);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Team member removed successfully',
        data: deleted,
      });
    } catch (err) {
      next(err);
    }
  };
}

export const userController = new UserController();
