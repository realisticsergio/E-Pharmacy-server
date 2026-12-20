const Product = require('../models/Product');
const { httpError } = require('../utils/httpError');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getProducts = async (req, res) => {
  const { name, category, page, limit } = req.validatedQuery;

  const filter = {};
  if (name) filter.name = { $regex: escapeRegex(name), $options: 'i' };
  if (category) {
    filter.category = { $regex: `^${escapeRegex(category)}$`, $options: 'i' };
  }

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort({ name: 1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    products,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) throw httpError(404, 'Product not found');
  res.status(200).json(product);
};

module.exports = { getProducts, getProductById };
