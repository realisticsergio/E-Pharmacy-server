const { Schema, model } = require('mongoose');

// Mirrors the pre-populated `reviews` collection (customer testimonials).
const reviewSchema = new Schema(
  {
    name: { type: String, required: true },
    testimonial: { type: String, required: true },
  },
  { versionKey: false },
);

const Review = model('Review', reviewSchema, 'reviews');

module.exports = Review;
