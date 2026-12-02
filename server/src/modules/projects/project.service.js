import { projectRepository } from './project.repository.js';
import { ApiError } from '../../utils/apiError.js';

export class ProjectService {
  async getAllProjects(filters) {
    return await projectRepository.findAll(filters);
  }

  async getProjectById(id) {
    const project = await projectRepository.findById(id);
    if (!project) {
      throw ApiError.notFound(`Project with id '${id}' was not found.`, 'PROJECT_NOT_FOUND');
    }
    return project;
  }

  async createProject(data) {
    const existing = await projectRepository.findByKey(data.key);
    if (existing) {
      throw ApiError.conflict(
        `Project key '${data.key}' is already in use by project '${existing.name}'. Please choose another key.`,
        'DUPLICATE_PROJECT_KEY'
      );
    }

    return await projectRepository.create({
      ...data,
      key: data.key.toUpperCase(),
    });
  }

  async deleteProject(id) {
    const deleted = await projectRepository.delete(id);
    if (!deleted) {
      throw ApiError.notFound(`Project with id '${id}' was not found.`, 'PROJECT_NOT_FOUND');
    }
    return deleted;
  }
}

export const projectService = new ProjectService();
