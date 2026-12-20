const { Router } = require('express');

const {
  getCustomerReviews,
  getPromoBanners,
} = require('../controllers/contentController');

const router = Router();

router.get('/customer-reviews', getCustomerReviews);
router.get('/promo-banners', getPromoBanners);

module.exports = router;
