const { httpError } = require('../utils/httpError');

// Strict check: mongoose's isValid() also accepts any 12-character string.
const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i;

const validateObjectId =
  (param = 'id') =>
  (req, res, next) => {
    if (!OBJECT_ID_PATTERN.test(req.params[param])) {
      return next(httpError(400, `Invalid ${param}`));
    }
    next();
  };

module.exports = validateObjectId;
