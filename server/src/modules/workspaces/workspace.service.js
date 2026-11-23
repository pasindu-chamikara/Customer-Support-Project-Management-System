import { workspaceRepository } from './workspace.repository.js';
import { ApiError } from '../../utils/apiError.js';

export class WorkspaceService {
  async getWorkspaces(organisationId) {
    return await workspaceRepository.getWorkspaces(organisationId);
  }

  async getWorkspaceHierarchy(workspaceId) {
    const hierarchy = await workspaceRepository.getHierarchy(workspaceId);
    if (!hierarchy || !hierarchy.workspace) {
      throw ApiError.notFound('Workspace not found', 'WORKSPACE_NOT_FOUND');
    }
    return hierarchy;
  }

  async createSpace(data) {
    if (!data.name || data.name.trim().length === 0) {
      throw ApiError.badRequest('Space name is required', 'VALIDATION_ERROR');
    }
    return await workspaceRepository.createSpace({
      ...data,
      name: data.name.trim(),
    });
  }

  async createList(data) {
    if (!data.name || data.name.trim().length === 0) {
      throw ApiError.badRequest('List name is required', 'VALIDATION_ERROR');
    }
    if (!data.spaceId) {
      throw ApiError.badRequest('Space ID is required for list creation', 'VALIDATION_ERROR');
    }
    return await workspaceRepository.createList({
      ...data,
      name: data.name.trim(),
    });
  }
}

export const workspaceService = new WorkspaceService();
