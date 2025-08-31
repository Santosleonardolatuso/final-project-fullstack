const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const sequelize = require('./config/db');

// Models registration
require('./models/User');
require('./models/Product');

const app = express();

app.use(cors());
app.use(express.json());

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Health check
app.get('/', (req, res) => res.json({ status: 'ok', message: 'API running' }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Simple EJS demo page (server-side rendering)
const Product = require('./models/Product');
app.get('/ejs/products', async (req, res) => {
  try {
    const items = await Product.findAll({ limit: 20, order: [['createdAt', 'DESC']] });
    res.render('index', { items });
  } catch (e) {
    res.status(500).send('Error loading products');
  }
});

module.exports = app;
