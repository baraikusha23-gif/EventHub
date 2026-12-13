
const express = require('express');
const cors = require('cors');

const eventRoutes = require('./routes/eventRoutes');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/admin', adminRoutes);

// Health check route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Event Ticket Booking API is running!'
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Event routes
app.use('/api/events', eventRoutes);

// Booking routes
app.use('/api', bookingRoutes);

module.exports = app;
