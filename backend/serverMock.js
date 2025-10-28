const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Use mock routes instead of MongoDB routes
const bookRoutes = require('./routes/bookRoutesMock');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/books', bookRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Book Inventory API is running (Mock Mode)',
    timestamp: new Date().toISOString(),
    database: 'In-Memory Mock Database'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('🚀 Server running on port', PORT);
  console.log('📍 API Endpoints:');
  console.log(`   - Health: http://localhost:${PORT}/api/health`);
  console.log(`   - Books: http://localhost:${PORT}/api/books`);
  console.log(`   - Stats: http://localhost:${PORT}/api/books/stats/summary`);
  console.log('');
  console.log('🧪 RUNNING IN MOCK MODE');
  console.log('📚 Using in-memory database with sample books');
  console.log('💡 Data will reset when server restarts');
  console.log('');
  console.log('🔧 To use MongoDB:');
  console.log('   1. Install MongoDB');
  console.log('   2. Start MongoDB service');
  console.log('   3. Rename server.js.backup to server.js');
  console.log('   4. Restart server');
});

module.exports = app;