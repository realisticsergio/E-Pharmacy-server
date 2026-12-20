const { httpError } = require('../utils/httpError');

// Validates req.query against a Joi schema. Express 5 exposes req.query as a
// read-only getter, so the sanitized value is stored on req.validatedQuery.
const validateQuery = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.query ?? {}, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join('; ');
    return next(httpError(400, message));
  }

  req.validatedQuery = value;
  next();
};

module.exports = validateQuery;
