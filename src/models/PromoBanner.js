const { Schema, model } = require('mongoose');

const promoBannerSchema = new Schema(
  {
    title: { type: String, required: true },
    discount: { type: String },
    buttonText: { type: String },
    link: { type: String },
  },
  { versionKey: false },
);

const PromoBanner = model('PromoBanner', promoBannerSchema, 'promobanners');

module.exports = PromoBanner;
