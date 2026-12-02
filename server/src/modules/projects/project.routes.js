import { Router } from 'express';
import { projectController } from './project.controller.js';
import { optionalAuthenticate } from '../auth/auth.middleware.js';

const router = Router();

router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);
router.post('/', optionalAuthenticate, projectController.create);
router.delete('/:id', optionalAuthenticate, projectController.delete);

export const projectRoutes = router;
