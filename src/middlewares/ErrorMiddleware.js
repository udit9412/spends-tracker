// src/middlewares/ErrorMiddleware.js
const config = require('../config');

const ErrorMiddleware = (err, req, res, next) => {
  console.error(`[Error] ${req.method} ${req.url}:`, err.stack);

  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';
  let code = 'INTERNAL_ERROR';

  if (message === 'NEED_GOOGLE_AUTH') {
    status = 401;
    code = 'NEED_GOOGLE_AUTH';
    message = 'Please connect your Google account to continue.';
  }

  res.status(status).json({
    error: {
      message,
      status,
      code,
      timestamp: new Date().toISOString(),
      path: req.url,
      ...(config.env === 'development' && { stack: err.stack })
    }
  });
};

module.exports = ErrorMiddleware;
