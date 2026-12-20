const { Router } = require('express');

const {
  getProducts,
  getProductById,
} = require('../controllers/productController');
const validateQuery = require('../middlewares/validateQuery');
const validateObjectId = require('../middlewares/validateObjectId');
const { productsQuerySchema } = require('../validators/productSchemas');

const router = Router();

router.get('/', validateQuery(productsQuerySchema), getProducts);
router.get('/:id', validateObjectId('id'), getProductById);

module.exports = router;
