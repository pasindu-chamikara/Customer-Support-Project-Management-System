import { User } from './user.model.js';
import { getDatabaseStatus } from '../../config/database.js';

// Clean in-memory user registry for development fallback
const memoryUsers = [];

export class UserRepository {
  async findAll({ search = '', role = null } = {}) {
    const isDbConnected = getDatabaseStatus().isConnected;

    if (isDbConnected) {
      const query = {};
      if (role) query.globalRole = role;
      if (search) {
        query.$or = [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ];
      }
      return await User.find(query).sort({ createdAt: -1 });
    }

    return memoryUsers.filter((u) => {
      if (role && u.globalRole !== role) return false;
      if (search) {
        const term = search.toLowerCase();
        return (
          u.firstName?.toLowerCase().includes(term) ||
          u.lastName?.toLowerCase().includes(term) ||
          u.email?.toLowerCase().includes(term)
        );
      }
      return true;
    });
  }

  async findById(id) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findById(id);
    }
    return memoryUsers.find((u) => u.id === id || u._id === id) || null;
  }

  async findByEmail(email) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findOne({ email: email.toLowerCase() });
    }
    return memoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async create(data) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      const doc = new User(data);
      return await doc.save();
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      _id: `usr_${Date.now()}`,
      ...data,
      status: data.status || 'ACTIVE',
      createdAt: new Date().toISOString(),
    };
    memoryUsers.unshift(newUser);
    return newUser;
  }

  async updateRole(id, newRole) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await User.findByIdAndUpdate(id, { globalRole: newRole }, { new: true });
    }

    const user = memoryUsers.find((u) => u.id === id || u._id === id);
    if (user) {
      user.globalRole = newRole;
      user.updatedAt = new Date().toISOString();
      return user;
    }
    return null;
  }
}

export const userRepository = new UserRepository();
