const User = require('../models/User');
const { httpError } = require('../utils/httpError');
const { verifyToken } = require('../services/tokenService');

// Verifies "Authorization: Bearer <token>" and attaches the user to req.user.
const authMiddleware = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return next(httpError(401, 'Not authorized'));
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    return next(httpError(401, 'Not authorized'));
  }

  const user = await User.findById(payload.id).select('+token');
  // The stored token must match, so logout invalidates previously issued tokens.
  if (!user || user.token !== token) {
    return next(httpError(401, 'Not authorized'));
  }

  req.user = user;
  req.token = token;
  next();
};

module.exports = authMiddleware;
