// backend/server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./src/routes/auth');
const txRoutes = require('./src/routes/transactions');
const analyticsRoutes = require('./src/routes/analytics');

app.get('/', (req, res) => res.json({status: 'ok', service: 'finance-backend'}));
app.use('/auth', authRoutes);
app.use('/api/transactions', txRoutes);
app.use('/api/analytics', analyticsRoutes);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/financetracker';

mongoose.connect(MONGODB_URI, { })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    app.listen(PORT, () => console.log(`Backend running without DB on http://localhost:${PORT}`));
  });
