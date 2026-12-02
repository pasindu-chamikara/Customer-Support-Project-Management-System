import bcrypt from 'bcryptjs';
import { userRepository } from './user.repository.js';
import { SYSTEM_ROLES } from '../roles/roles.constants.js';
import { ApiError } from '../../utils/apiError.js';

export class UserService {
  async getAllUsers(filters = {}) {
    return await userRepository.findAll(filters);
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw ApiError.notFound(`User with id '${id}' was not found.`, 'USER_NOT_FOUND');
    }
    return user;
  }

  async createUser(data) {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) {
      throw ApiError.conflict(`A user with email '${data.email}' already exists.`, 'DUPLICATE_EMAIL');
    }

    // Verify role is valid
    const validRoles = SYSTEM_ROLES.map((r) => r.code);
    if (data.globalRole && !validRoles.includes(data.globalRole)) {
      throw ApiError.badRequest(`Invalid role '${data.globalRole}'.`, 'INVALID_ROLE');
    }

    let passwordHash = data.passwordHash;
    if (!passwordHash) {
      const plainPassword = data.password || Math.random().toString(36).slice(-10);
      passwordHash = await bcrypt.hash(plainPassword, 10);
    }

    const { password, ...userData } = data;

    return await userRepository.create({
      ...userData,
      passwordHash,
    });
  }

  async updateUserRole(userId, newRole) {
    const validRoles = SYSTEM_ROLES.map((r) => r.code);
    if (!validRoles.includes(newRole)) {
      throw ApiError.badRequest(`Invalid role '${newRole}'.`, 'INVALID_ROLE');
    }

    const updated = await userRepository.updateRole(userId, newRole);
    if (!updated) {
      throw ApiError.notFound(`User with id '${userId}' was not found.`, 'USER_NOT_FOUND');
    }
    return updated;
  }

  async approveUser(userId, approvedById = null, globalRole = null) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound(`User with id '${userId}' was not found.`, 'USER_NOT_FOUND');
    }

    const extraFields = {};
    if (globalRole) {
      const validRoles = SYSTEM_ROLES.map((r) => r.code);
      if (!validRoles.includes(globalRole)) {
        throw ApiError.badRequest(`Invalid role '${globalRole}'.`, 'INVALID_ROLE');
      }
      extraFields.globalRole = globalRole;
      if (['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER', 'TEAM_LEAD', 'DEVELOPER', 'DESIGNER', 'QA_ENGINEER', 'SUPPORT_AGENT', 'BUSINESS_ANALYST', 'FINANCE_BILLING', 'AUDITOR'].includes(globalRole)) {
        extraFields.userType = 'INTERNAL';
      } else {
        extraFields.userType = 'CUSTOMER';
      }
    }

    const updated = await userRepository.updateStatus(userId, 'ACTIVE', approvedById, extraFields);
    return updated;
  }

  async rejectUser(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound(`User with id '${userId}' was not found.`, 'USER_NOT_FOUND');
    }

    const updated = await userRepository.updateStatus(userId, 'SUSPENDED');
    return updated;
  }

  async deleteUser(userId) {
    const deleted = await userRepository.delete(userId);
    if (!deleted) {
      throw ApiError.notFound(`User with id '${userId}' was not found.`, 'USER_NOT_FOUND');
    }
    return deleted;
  }
}

export const userService = new UserService();
