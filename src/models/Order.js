const { Schema, model } = require('mongoose');

const PAYMENT_METHODS = ['Cash On Delivery', 'Bank'];

// Items are a snapshot of the products at checkout time, so later price
// changes do not alter past orders.
const orderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    photo: { type: String },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    subtotal: { type: Number, required: true },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    paymentMethod: { type: String, enum: PAYMENT_METHODS, required: true },
    totalAmount: { type: Number, required: true },
    status: { type: String, default: 'Pending' },
  },
  { versionKey: false, timestamps: true },
);

const Order = model('Order', orderSchema, 'orders');

module.exports = { Order, PAYMENT_METHODS };
