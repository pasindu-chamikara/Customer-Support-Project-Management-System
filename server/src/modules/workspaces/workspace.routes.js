import { Router } from 'express';
import { workspaceController } from './workspace.controller.js';

const router = Router();

router.get('/', workspaceController.getWorkspaces);
router.get('/:workspaceId/hierarchy', workspaceController.getHierarchy);
router.post('/spaces', workspaceController.createSpace);
router.post('/lists', workspaceController.createList);

export const workspaceRoutes = router;
