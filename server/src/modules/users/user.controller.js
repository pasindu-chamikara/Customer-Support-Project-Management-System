import { userService } from './user.service.js';
import { sendSuccess, sendCreated } from '../../utils/apiResponse.js';
import { z } from 'zod';

const inviteUserSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional().default(''),
  email: z.string().email('Invalid email address'),
  globalRole: z.string().min(1, 'Role selection is required'),
  department: z.string().optional().default('Engineering'),
});

const updateRoleSchema = z.object({
  globalRole: z.string().min(1, 'Role selection is required'),
});

export class UserController {
  getAll = async (req, res, next) => {
    try {
      const { search, role } = req.query;
      const users = await userService.getAllUsers({ search, role });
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
      const validated = inviteUserSchema.parse(req.body);
      const user = await userService.createUser(validated);
      return sendCreated(res, {
        message: 'Team member added successfully',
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
}

export const userController = new UserController();
