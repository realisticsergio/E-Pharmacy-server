const { httpError } = require('../utils/httpError');

const notFoundHandler = (req, res, next) => {
  next(httpError(404, `Route ${req.method} ${req.originalUrl} not found`));
};

module.exports = notFoundHandler;
