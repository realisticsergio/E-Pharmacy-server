const { Schema, model } = require('mongoose');

// Mirrors the pre-populated pharmacy collections (read-only data).
const storeSchema = new Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String },
    phone: { type: String },
    rating: { type: Number, min: 0, max: 5 },
  },
  { versionKey: false },
);

// Full store list.
const Store = model('Store', storeSchema, 'pharmacies');
// Stores shown in the "Your Nearest Medicine Store" block.
const NearestStore = model('NearestStore', storeSchema, 'nearest_pharmacies');

module.exports = { Store, NearestStore };
