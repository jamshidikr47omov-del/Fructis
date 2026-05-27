const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fructis';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB ulandi'))
  .catch(err => console.error('❌ MongoDB ulanishda xato:', err));

// Basic Route
app.get('/', (req, res) => {
  res.send('Fructis Backend API is running...');
});

// Import Routes
const authRoutes = require('./routes/auth');
const priceRoutes = require('./routes/prices');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/prices', priceRoutes);


app.listen(PORT, () => {
  console.log(`🚀 Server http://localhost:${PORT} portida ish boshladi`);
});
