// 🔹 Load env FIRST
require('dotenv').config();

if (Buffer.byteLength(process.env.JWT_SECRET || '') < 32) {
  throw new Error('JWT_SECRET must be configured with at least 32 bytes.');
}

const express = require('express');
const cors = require('cors');
const sequelize = require('./src/utils/db'); // ✅ FIXED PATH
const routes = require('./src/routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.disable('x-powered-by');
const allowedOrigins = (process.env.CLIENT_ORIGINS || 'http://localhost:5173')
  .split(',').map((origin) => origin.trim());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Test route
app.get('/', (req, res) => {
  res.status(200).send('Backend is running');
});

// Routes
app.use('/api', routes);

// Error handler
app.use((err, req, res, next) => {
  if (err.status === 400 || err.status === 413) {
    return res.status(err.status).json({ error: 'Invalid or oversized request body.' });
  }
  console.error('API request failed', err.name);
  return res.status(500).json({ error: 'Something went wrong!' });
});

// 🔹 DB connection + server start
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    if (process.env.NODE_ENV !== 'production') await sequelize.sync();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Database startup failed:', error.name);
    process.exitCode = 1;
  }
}

if (require.main === module) startServer();

module.exports = app;
