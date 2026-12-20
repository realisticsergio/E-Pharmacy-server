const Joi = require('joi');

// Letters (any alphabet), spaces, apostrophes, dots and hyphens.
const NAME_PATTERN = /^[\p{L}][\p{L}\s'.-]*$/u;
// Optional leading "+", then 10-15 digits.
const PHONE_PATTERN = /^\+?\d{10,15}$/;
// At least one letter and one digit.
const PASSWORD_PATTERN = /^(?=.*\p{L})(?=.*\d).+$/u;

const email = Joi.string().trim().lowercase().email().max(254).required();

const registerSchema = Joi.object({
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
  email,
  phone: Joi.string().trim().pattern(PHONE_PATTERN).required().messages({
    'string.pattern.base':
      'phone must contain 10-15 digits, optionally starting with "+"',
  }),
  password: Joi.string()
    .min(8)
    .max(64)
    .pattern(PASSWORD_PATTERN)
    .required()
    .messages({
      'string.pattern.base':
        'password must contain at least one letter and one digit',
    }),
});

const loginSchema = Joi.object({
  email,
  password: Joi.string().required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  NAME_PATTERN,
  PHONE_PATTERN,
};
