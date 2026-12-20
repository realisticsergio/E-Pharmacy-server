const { httpError } = require('../utils/httpError');

// Validates req.body against a Joi schema and replaces it with the sanitized value.
const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body ?? {}, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join('; ');
    return next(httpError(400, message));
  }

  req.body = value;
  next();
};

module.exports = validateBody;
