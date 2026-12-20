const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const notFoundHandler = require('./middlewares/notFoundHandler');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: corsOrigins.length ? corsOrigins : false }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/user', userRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
