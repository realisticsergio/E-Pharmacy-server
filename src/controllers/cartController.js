const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { Order } = require('../models/Order');
const { httpError } = require('../utils/httpError');

const PRODUCT_FIELDS = 'name photo price category suppliers stock';

// Product prices are stored as strings in the pre-populated collection.
const toPrice = (value) => {
  const price = Number.parseFloat(value);
  return Number.isFinite(price) ? price : 0;
};

const round2 = (value) => Math.round(value * 100) / 100;

// Resolves cart items against products; items whose product no longer exists are skipped.
const buildCartView = async (items) => {
  const ids = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: ids } })
    .select(PRODUCT_FIELDS)
    .lean();
  const byId = new Map(products.map((p) => [p._id.toString(), p]));

  const resolved = items
    .map((item) => {
      const product = byId.get(item.productId.toString());
      if (!product) return null;
      const subtotal = round2(toPrice(product.price) * item.quantity);
      return { product, quantity: item.quantity, subtotal };
    })
    .filter(Boolean);

  const totalAmount = round2(
    resolved.reduce((sum, item) => sum + item.subtotal, 0),
  );

  return { items: resolved, totalAmount };
};

const getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id }).lean();
  res.status(200).json(await buildCartView(cart?.items ?? []));
};

const updateCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user._id;

  if (quantity === 0) {
    await Cart.updateOne({ userId }, { $pull: { items: { productId } } });
  } else {
    if (!(await Product.exists({ _id: productId }))) {
      throw httpError(404, 'Product not found');
    }

    const { matchedCount } = await Cart.updateOne(
      { userId, 'items.productId': productId },
      { $set: { 'items.$.quantity': quantity } },
    );
    if (matchedCount === 0) {
      await Cart.updateOne(
        { userId },
        { $push: { items: { productId, quantity } } },
        { upsert: true },
      );
    }
  }

  const cart = await Cart.findOne({ userId }).lean();
  res.status(200).json(await buildCartView(cart?.items ?? []));
};

const checkout = async (req, res) => {
  const userId = req.user._id;

  // Empty the cart atomically and keep its previous items, so concurrent
  // checkouts cannot turn the same cart into two orders.
  const cart = await Cart.findOneAndUpdate(
    { userId, 'items.0': { $exists: true } },
    { $set: { items: [] } },
    { returnDocument: 'before' },
  ).lean();
  if (!cart) {
    throw httpError(400, 'Cart is empty');
  }

  const { items, totalAmount } = await buildCartView(cart.items);
  if (items.length === 0) {
    throw httpError(400, 'Cart is empty');
  }

  try {
    const order = await Order.create({
      userId,
      items: items.map(({ product, quantity, subtotal }) => ({
        productId: product._id,
        name: product.name,
        photo: product.photo,
        price: toPrice(product.price),
        quantity,
        subtotal,
      })),
      ...req.body,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    // Restore the cart if the order could not be saved.
    await Cart.updateOne({ userId }, { $set: { items: cart.items } });
    throw error;
  }
};

module.exports = { getCart, updateCart, checkout };
