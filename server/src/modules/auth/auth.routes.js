import { Router } from 'express';
import { authController } from './auth.controller.js';
import { optionalAuthenticate } from './auth.middleware.js';

const router = Router();

router.post('/login', authController.login);
router.post('/register-client', authController.registerClient);
router.post('/logout', authController.logout);
router.get('/me', optionalAuthenticate, authController.me);

export const authRoutes = router;
