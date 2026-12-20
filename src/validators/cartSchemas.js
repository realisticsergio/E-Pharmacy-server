const Joi = require('joi');

const { PAYMENT_METHODS } = require('../models/Order');
const { NAME_PATTERN, PHONE_PATTERN } = require('./userSchemas');

const MAX_QUANTITY = 99;

// Sets the absolute quantity of one product; 0 removes it from the cart.
const updateCartSchema = Joi.object({
  productId: Joi.string()
    .trim()
    .pattern(/^[a-f\d]{24}$/i)
    .required()
    .messages({ 'string.pattern.base': 'productId must be a valid id' }),
  quantity: Joi.number().integer().min(0).max(MAX_QUANTITY).required(),
});

const checkoutSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .pattern(NAME_PATTERN)
    .required()
    .messages({
      'string.pattern.base':
        'name may contain only letters, spaces, apostrophes, dots and hyphens',
    }),
  email: Joi.string().trim().lowercase().email().max(254).required(),
  phone: Joi.string().trim().pattern(PHONE_PATTERN).required().messages({
    'string.pattern.base':
      'phone must contain 10-15 digits, optionally starting with "+"',
  }),
  address: Joi.string().trim().min(5).max(200).required(),
  paymentMethod: Joi.string()
    .valid(...PAYMENT_METHODS)
    .required(),
});

module.exports = { updateCartSchema, checkoutSchema, MAX_QUANTITY };
