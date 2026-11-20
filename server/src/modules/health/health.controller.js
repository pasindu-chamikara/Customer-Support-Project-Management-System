import { healthService } from './health.service.js';
import { sendSuccess } from '../../utils/apiResponse.js';

export class HealthController {
  getLiveness = (req, res) => {
    const data = healthService.getLiveness();
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Service is alive and healthy',
      data,
    });
  };

  getReadiness = (req, res) => {
    const data = healthService.getReadiness();
    const statusCode = data.ready ? 200 : 503;
    return sendSuccess(res, {
      statusCode,
      message: data.ready ? 'Service is ready to handle traffic' : 'Service is not fully ready',
      data,
    });
  };
}

export const healthController = new HealthController();
