import bcrypt from 'bcryptjs';
import { User } from './user.model.js';
import { getDatabaseStatus } from '../../config/database.js';

// Pre-compute secure development credentials
const defaultPasswordHash = bcrypt.hashSync('Admin123!', 10);
const defaultClientHash = bcrypt.hashSync('Client123!', 10);

// Default seeded accounts for development fallback & immediate login
const memoryUsers = [
  {
    id: 'usr_admin_default',
    _id: 'usr_admin_default',
    email: 'admin@pixzora.com',
    passwordHash: defaultPasswordHash,
    firstName: 'Alex',
    lastName: 'Morgan',
    globalRole: 'SUPER_ADMIN',
    userType: 'INTERNAL',
    department: 'Executive',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_dev_default',
    _id: 'usr_dev_default',
    email: 'dev@pixzora.com',
    passwordHash: defaultPasswordHash,
    firstName: 'David',
    lastName: 'Chen',
    globalRole: 'DEVELOPER',
    userType: 'INTERNAL',
    department: 'Engineering',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_client_default',
    _id: 'usr_client_default',
    email: 'client@pixzora.com',
    passwordHash: defaultClientHash,
    firstName: 'Sarah',
    lastName: 'Jenkins',
    companyName: 'Pixzora Labs',
    globalRole: 'CUSTOMER_OWNER',
    userType: 'CUSTOMER',
    department: 'Client Partner',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_pending_client_sample',
    _id: 'usr_pending_client_sample',
    email: 'newclient@example.com',
    passwordHash: defaultClientHash,
    firstName: 'Emily',
    lastName: 'Watson',
    companyName: 'Pixzora Labs',
    globalRole: 'CUSTOMER_OWNER',
    userType: 'CUSTOMER',
    department: 'Client Partner',
    status: 'PENDING',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export class UserRepository {
  async findAll({ search = '', role = null, status = null, userType = null } = {}) {
    const isDbConnected = getDatabaseStatus().isConnected;

    if (isDbConnected) {
      const query = {};
      if (role) query.globalRole = role;
      if (status) query.status = status;
      if (userType) query.userType = userType;
      if (search) {
        query.$or = [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { companyName: { $regex: search, $options: 'i' } },
        ];
      }
      return await User.find(query).select('-passwordHash').sort({ createdAt: -1 });
    }

    return memoryUsers
      .filter((u) => {
        if (role && u.globalRole !== role) return false;
        if (status && u.status !== status) return false;
        if (userType && u.userType !== userType) return false;
        if (search) {
          const term = search.toLowerCase();
          return (
            u.firstName?.toLowerCase().includes(term) ||
            u.lastName?.toLowerCase().includes(term) ||
            u.email?.toLowerCase().includes(term) ||
            u.companyName?.toLowerCase().includes(term)
          );
        }
        return true;
      })
      .map(({ passwordHash, ...rest }) => rest);
  }

  async findById(id) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findById(id).select('-passwordHash');
    }
    const u = memoryUsers.find((x) => x.id === id || x._id === id);
    if (!u) return null;
    const { passwordHash, ...rest } = u;
    return rest;
  }

  async findByEmailWithPassword(email) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findOne({ email: email.toLowerCase() });
    }
    return memoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async findByEmail(email) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findOne({ email: email.toLowerCase() }).select('-passwordHash');
    }
    const u = memoryUsers.find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u) return null;
    const { passwordHash, ...rest } = u;
    return rest;
  }

  async create(data) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      const doc = new User(data);
      const saved = await doc.save();
      const obj = saved.toObject();
      delete obj.passwordHash;
      return obj;
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      _id: `usr_${Date.now()}`,
      ...data,
      status: data.status || 'ACTIVE',
      createdAt: new Date().toISOString(),
    };
    memoryUsers.unshift(newUser);
    const { passwordHash, ...rest } = newUser;
    return rest;
  }

  async updateRole(id, newRole) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findByIdAndUpdate(id, { globalRole: newRole }, { new: true }).select('-passwordHash');
    }

    const user = memoryUsers.find((u) => u.id === id || u._id === id);
    if (user) {
      user.globalRole = newRole;
      user.updatedAt = new Date().toISOString();
      const { passwordHash, ...rest } = user;
      return rest;
    }
    return null;
  }

  async updateStatus(id, newStatus, approvedById = null, extraFields = {}) {
    const isDbConnected = getDatabaseStatus().isConnected;
    const updates = {
      status: newStatus,
      ...(approvedById ? { approvedBy: approvedById, approvedAt: new Date() } : {}),
      ...extraFields,
    };

    if (isDbConnected) {
      return await User.findByIdAndUpdate(id, updates, { new: true }).select('-passwordHash');
    }

    const user = memoryUsers.find((u) => u.id === id || u._id === id);
    if (user) {
      Object.assign(user, updates, { updatedAt: new Date().toISOString() });
      const { passwordHash, ...rest } = user;
      return rest;
    }
    return null;
  }

  async delete(id) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findByIdAndDelete(id).select('-passwordHash');
    }

    const index = memoryUsers.findIndex((u) => u.id === id || u._id === id);
    if (index === -1) return null;
    const [removed] = memoryUsers.splice(index, 1);
    const { passwordHash, ...rest } = removed;
    return rest;
  }
}

export const userRepository = new UserRepository();
