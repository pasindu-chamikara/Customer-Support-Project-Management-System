import { Router } from 'express';
import { userController } from './user.controller.js';

const router = Router();

router.get('/', userController.getAll);
router.post('/', userController.create);
router.patch('/:id/role', userController.updateRole);

export const userRoutes = router;
