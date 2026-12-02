import { projectService } from './project.service.js';
import { createProjectSchema } from './project.validation.js';
import { sendSuccess, sendCreated } from '../../utils/apiResponse.js';
import { ApiError } from '../../utils/apiError.js';

const ALLOWED_PROJECT_MANAGERS = ['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER'];

export class ProjectController {
  getAll = async (req, res, next) => {
    try {
      const { search, status } = req.query;
      const projects = await projectService.getAllProjects({ search, status });
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Projects retrieved successfully',
        data: projects,
      });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req, res, next) => {
    try {
      const project = await projectService.getProjectById(req.params.id);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Project retrieved successfully',
        data: project,
      });
    } catch (err) {
      next(err);
    }
  };

  create = async (req, res, next) => {
    try {
      if (req.user && !ALLOWED_PROJECT_MANAGERS.includes(req.user.globalRole)) {
        throw ApiError.forbidden(
          'Only administrators and project managers can create projects.',
          'FORBIDDEN_PM_OR_ADMIN_ONLY'
        );
      }
      const validatedData = createProjectSchema.parse(req.body);
      const newProject = await projectService.createProject(validatedData);
      return sendCreated(res, {
        message: 'Project created successfully',
        data: newProject,
      });
    } catch (err) {
      next(err);
    }
  };

  delete = async (req, res, next) => {
    try {
      if (req.user && !ALLOWED_PROJECT_MANAGERS.includes(req.user.globalRole)) {
        throw ApiError.forbidden(
          'Only administrators and project managers can delete projects.',
          'FORBIDDEN_PM_OR_ADMIN_ONLY'
        );
      }
      const deleted = await projectService.deleteProject(req.params.id);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Project deleted successfully',
        data: deleted,
      });
    } catch (err) {
      next(err);
    }
  };
}

export const projectController = new ProjectController();
