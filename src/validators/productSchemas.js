const Joi = require('joi');

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 100;

const productsQuerySchema = Joi.object({
  name: Joi.string().trim().max(100).allow(''),
  category: Joi.string().trim().max(50).allow(''),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(MAX_LIMIT).default(DEFAULT_LIMIT),
})
  // `title` (PRD wording) is accepted as an alias for the DB field `name`.
  .rename('title', 'name', { ignoreUndefined: true });

module.exports = { productsQuerySchema };
