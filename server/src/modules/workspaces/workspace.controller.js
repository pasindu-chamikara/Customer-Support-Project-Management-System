import { workspaceService } from './workspace.service.js';
import { sendSuccess, sendCreated } from '../../utils/apiResponse.js';

export class WorkspaceController {
  getWorkspaces = async (req, res, next) => {
    try {
      const orgId = req.query.organisationId || 'org_pixzora_host';
      const workspaces = await workspaceService.getWorkspaces(orgId);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Workspaces retrieved successfully',
        data: workspaces,
      });
    } catch (err) {
      next(err);
    }
  };

  getHierarchy = async (req, res, next) => {
    try {
      const workspaceId = req.params.workspaceId || 'ws_primary';
      const hierarchy = await workspaceService.getWorkspaceHierarchy(workspaceId);
      return sendSuccess(res, {
        statusCode: 200,
        message: 'Workspace hierarchy retrieved successfully',
        data: hierarchy,
      });
    } catch (err) {
      next(err);
    }
  };

  createSpace = async (req, res, next) => {
    try {
      const newSpace = await workspaceService.createSpace(req.body);
      return sendCreated(res, {
        message: 'Space created successfully',
        data: newSpace,
      });
    } catch (err) {
      next(err);
    }
  };

  createList = async (req, res, next) => {
    try {
      const newList = await workspaceService.createList(req.body);
      return sendCreated(res, {
        message: 'List created successfully',
        data: newList,
      });
    } catch (err) {
      next(err);
    }
  };
}

export const workspaceController = new WorkspaceController();
