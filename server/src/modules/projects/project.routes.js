import { Router } from 'express';
import { projectController } from './project.controller.js';

const router = Router();

router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);
router.post('/', projectController.create);

export const projectRoutes = router;
