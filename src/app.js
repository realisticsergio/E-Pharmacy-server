const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const userRoutes = require('./routes/userRoutes');
const storeRoutes = require('./routes/storeRoutes');
const productRoutes = require('./routes/productRoutes');
const contentRoutes = require('./routes/contentRoutes');
const cartRoutes = require('./routes/cartRoutes');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');
const openapi = require('./docs/openapi');

const app = express();

const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Only the listed origins may call the API from a browser; with none, all
// cross-origin requests are refused.
if (!corsOrigins.length) {
  console.warn('CORS_ORIGINS is empty: cross-origin requests are blocked');
}
app.use(cors({ origin: corsOrigins.length ? corsOrigins : false }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// API docs are on unless ENABLE_API_DOCS=false.
if (process.env.ENABLE_API_DOCS !== 'false') {
  app.get('/api-docs.json', (req, res) => res.status(200).json(openapi));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));
}

app.use('/api/user', userRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api', contentRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
