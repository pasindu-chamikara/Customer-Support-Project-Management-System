import { Project } from './project.model.js';
import { getDatabaseStatus } from '../../config/database.js';

// In-memory store fallback when database is disconnected in development
const memoryProjects = [];

export class ProjectRepository {
  async findAll({ search = '', status = null } = {}) {
    const isDbConnected = getDatabaseStatus().isConnected;

    if (isDbConnected) {
      const query = { isDeleted: false };
      if (status) query.status = status;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { key: { $regex: search, $options: 'i' } },
        ];
      }
      return await Project.find(query).sort({ createdAt: -1 });
    }

    // Fallback to memory store if database is offline
    return memoryProjects.filter((p) => {
      if (status && p.status !== status) return false;
      if (search) {
        const term = search.toLowerCase();
        return p.name.toLowerCase().includes(term) || p.key.toLowerCase().includes(term);
      }
      return true;
    });
  }

  async findByKey(key) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await Project.findOne({ key: key.toUpperCase(), isDeleted: false });
    }
    return memoryProjects.find((p) => p.key === key.toUpperCase()) || null;
  }

  async findById(id) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await Project.findOne({ _id: id, isDeleted: false });
    }
    return memoryProjects.find((p) => (p.id === id || p._id === id)) || null;
  }

  async create(data) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      const doc = new Project(data);
      return await doc.save();
    }

    const newProject = {
      id: `mem_${Date.now()}`,
      _id: `mem_${Date.now()}`,
      ...data,
      tasksCount: 0,
      createdAt: new Date().toISOString(),
    };
    memoryProjects.unshift(newProject);
    return newProject;
  }

  async delete(id) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await Project.findOneAndUpdate(
        { _id: id, isDeleted: false },
        { isDeleted: true },
        { new: true }
      );
    }

    const index = memoryProjects.findIndex((p) => p.id === id || p._id === id);
    if (index === -1) return null;
    const [removed] = memoryProjects.splice(index, 1);
    return removed;
  }
}

export const projectRepository = new ProjectRepository();
