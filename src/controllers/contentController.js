const Review = require('../models/Review');
const PromoBanner = require('../models/PromoBanner');

// Fallback used while the `promobanners` collection is empty (banners from the reference spec).
const DEFAULT_PROMO_BANNERS = [
  {
    title: 'Huge Sale',
    discount: '70%',
    buttonText: 'Shop now',
    link: '/medicine',
  },
  {
    title: 'Secure delivery',
    discount: '100%',
    buttonText: 'Read more',
    link: '/medicine-store',
  },
  { title: 'Off', discount: '35%', buttonText: 'Shop now', link: '/medicine' },
];

const getCustomerReviews = async (req, res) => {
  const reviews = await Review.find().lean();
  res.status(200).json(reviews);
};

const getPromoBanners = async (req, res) => {
  const banners = await PromoBanner.find().lean();
  res.status(200).json(banners.length ? banners : DEFAULT_PROMO_BANNERS);
};

module.exports = { getCustomerReviews, getPromoBanners };
