const { Router } = require('express');

const {
  getStores,
  getNearestStores,
} = require('../controllers/storeController');

const router = Router();

router.get('/', getStores);
router.get('/nearest', getNearestStores);

module.exports = router;
