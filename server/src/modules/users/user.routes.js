import { Router } from 'express';
import { userController } from './user.controller.js';
import { optionalAuthenticate } from '../auth/auth.middleware.js';

const router = Router();

router.get('/', userController.getAll);
router.post('/', optionalAuthenticate, userController.create);
router.patch('/:id/role', userController.updateRole);
router.patch('/:id/approve', userController.approve);
router.patch('/:id/reject', userController.reject);
router.delete('/:id', optionalAuthenticate, userController.delete);

export const userRoutes = router;
