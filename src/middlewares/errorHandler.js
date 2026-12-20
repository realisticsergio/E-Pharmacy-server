const mongoose = require('mongoose');
const { defaultMessages } = require('../utils/httpError');

// Maps known library errors to an HTTP status and a client-safe message.
const normalizeError = (err) => {
  if (err.type === 'entity.parse.failed') {
    return { status: 400, message: 'Invalid JSON body' };
  }
  if (err instanceof mongoose.Error.CastError) {
    return { status: 400, message: `Invalid ${err.path}: ${err.value}` };
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return { status: 400, message: err.message };
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    return {
      status: 409,
      message: field ? `${field} already exists` : 'Duplicate key',
    };
  }

  const status = err.status || err.statusCode || 500;
  const message =
    status >= 500
      ? defaultMessages[500]
      : err.message || defaultMessages[status];
  return { status, message };
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const { status, message } = normalizeError(err);
  if (status >= 500) console.error(err);

  res.status(status).json({ status, message });
};

module.exports = errorHandler;
