const { Router } = require('express');

const {
  getCart,
  updateCart,
  checkout,
} = require('../controllers/cartController');
const authMiddleware = require('../middlewares/authMiddleware');
const validateBody = require('../middlewares/validateBody');
const {
  updateCartSchema,
  checkoutSchema,
} = require('../validators/cartSchemas');

const router = Router();

router.use(authMiddleware);

router.get('/', getCart);
router.put('/update', validateBody(updateCartSchema), updateCart);
router.post('/checkout', validateBody(checkoutSchema), checkout);

module.exports = router;
