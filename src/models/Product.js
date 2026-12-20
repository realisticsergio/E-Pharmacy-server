const { Schema, model } = require('mongoose');

// Mirrors the pre-populated `products` collection: price and stock are stored as strings.
// The legacy `id` field is not unique, so products are addressed by `_id`.
const productSchema = new Schema(
  {
    id: { type: String },
    photo: { type: String },
    name: { type: String, required: true },
    suppliers: { type: String },
    stock: { type: String },
    price: { type: String },
    category: { type: String },
  },
  { versionKey: false },
);

const Product = model('Product', productSchema, 'products');

module.exports = Product;
