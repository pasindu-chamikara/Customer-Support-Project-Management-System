import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../users/user.repository.js';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/apiError.js';

export class AuthService {
  async registerClient({ firstName, lastName, email, password, companyName }) {
    const normalizedEmail = email.toLowerCase().trim();
    const existing = await userRepository.findByEmail(normalizedEmail);
    if (existing) {
      throw ApiError.conflict('An account with this email already exists.', 'EMAIL_ALREADY_EXISTS');
    }

    if (!password || password.length < 8) {
      throw ApiError.badRequest('Password must be at least 8 characters long.', 'PASSWORD_TOO_SHORT');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await userRepository.create({
      firstName: firstName.trim(),
      lastName: (lastName || '').trim(),
      email: normalizedEmail,
      passwordHash,
      companyName: (companyName || 'Pixzora Labs').trim(),
      userType: 'CUSTOMER',
      globalRole: 'CUSTOMER_OWNER',
      department: 'Client Partner',
      status: 'PENDING',
      isEmailVerified: false,
    });

    return {
      message: 'Registration submitted successfully. Your account is pending administrator approval.',
      status: 'PENDING',
      user: {
        id: user.id || user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        companyName: user.companyName,
        status: user.status,
        userType: user.userType,
      },
    };
  }

  async login({ email, password, portal = 'auto' }) {
    if (!email || !password) {
      throw ApiError.badRequest('Email and password are required.', 'MISSING_CREDENTIALS');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const userWithPassword = await userRepository.findByEmailWithPassword(normalizedEmail);
    if (!userWithPassword) {
      throw ApiError.unauthorized('Invalid email or password.', 'INVALID_CREDENTIALS');
    }

    const isMatch = await bcrypt.compare(password, userWithPassword.passwordHash);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password.', 'INVALID_CREDENTIALS');
    }

    // Status check
    if (userWithPassword.status === 'PENDING') {
      throw new ApiError(
        403,
        'Your registration is pending administrator approval. You will receive access once approved.',
        'ACCOUNT_PENDING'
      );
    }

    if (userWithPassword.status === 'SUSPENDED') {
      throw new ApiError(
        403,
        'Your account has been suspended. Please contact support.',
        'ACCOUNT_SUSPENDED'
      );
    }

    // Portal guard / isolation check (enforced when explicitly targetted)
    if (portal === 'staff' && userWithPassword.userType !== 'INTERNAL') {
      throw new ApiError(
        403,
        'This account is not authorized to access the staff portal. Please use the client portal.',
        'PORTAL_ACCESS_DENIED'
      );
    }

    if (portal === 'client' && userWithPassword.userType !== 'CUSTOMER') {
      throw new ApiError(
        403,
        'This is the client portal. Internal staff members should use the Staff Login.',
        'PORTAL_ACCESS_DENIED'
      );
    }

    const userId = userWithPassword._id ? userWithPassword._id.toString() : userWithPassword.id;
    const payload = {
      sub: userId,
      email: userWithPassword.email,
      globalRole: userWithPassword.globalRole,
      userType: userWithPassword.userType,
      companyName: userWithPassword.companyName,
    };

    const token = jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: '7d' });
    const userSafe = await userRepository.findById(userId);

    return { token, user: userSafe };
  }

  async getCurrentUser(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.', 'USER_NOT_FOUND');
    }
    return user;
  }
}

export const authService = new AuthService();
