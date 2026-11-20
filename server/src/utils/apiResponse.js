export const sendSuccess = (res, { statusCode = 200, message = 'Success', data = null, meta = null }) => {
  const payload = {
    success: true,
    statusCode,
    message,
    data,
  };

  if (meta) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
};

export const sendCreated = (res, { message = 'Resource created successfully', data = null }) => {
  return sendSuccess(res, { statusCode: 201, message, data });
};

export const sendPaginated = (res, { message = 'Records retrieved successfully', data = [], page = 1, limit = 20, total = 0 }) => {
  const totalPages = Math.ceil(total / limit) || 1;
  return sendSuccess(res, {
    statusCode: 200,
    message,
    data,
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  });
};

export const sendError = (res, { statusCode = 500, message = 'Internal Server Error', code = 'INTERNAL_ERROR', details = [] }) => {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    error: {
      code,
      message,
      details,
    },
  });
};
