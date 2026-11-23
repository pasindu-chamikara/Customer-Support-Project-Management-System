import { Router } from 'express';
import { SYSTEM_ROLES } from './roles.constants.js';
import { sendSuccess } from '../../utils/apiResponse.js';

const router = Router();

router.get('/', (req, res) => {
  return sendSuccess(res, {
    statusCode: 200,
    message: 'System roles retrieved successfully',
    data: SYSTEM_ROLES,
  });
});

export const roleRoutes = router;
