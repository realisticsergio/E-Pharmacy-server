const { Router } = require('express');

const {
  register,
  login,
  logout,
  getUserInfo,
} = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateBody = require('../middlewares/validateBody');
const { registerSchema, loginSchema } = require('../validators/userSchemas');

const router = Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.get('/logout', authMiddleware, logout);
router.get('/user-info', authMiddleware, getUserInfo);

module.exports = router;
