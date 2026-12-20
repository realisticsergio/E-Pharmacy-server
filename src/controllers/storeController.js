const { Store, NearestStore } = require('../models/Store');

const NEAREST_COUNT = 6;

const getStores = async (req, res) => {
  const stores = await Store.find().sort({ name: 1 }).lean();
  res.status(200).json(stores);
};

// The reference spec asks for 6 random stores from the nearest-stores collection.
const getNearestStores = async (req, res) => {
  const stores = await NearestStore.aggregate([
    { $sample: { size: NEAREST_COUNT } },
  ]);
  res.status(200).json(stores);
};

module.exports = { getStores, getNearestStores };
