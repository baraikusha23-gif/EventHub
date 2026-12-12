
const express = require('express');

const router = express.Router();

const {
  bookTickets,
  cancelBooking,
  getMyBookings
} = require('../controllers/bookingController');

const { protect } = require('../middlewares/authMiddleware');

// Book tickets - Logged-in users only
router.post('/events/:id/book', protect, bookTickets);

// My Bookings - Logged-in users only
router.get('/bookings/me', protect, getMyBookings);

// Cancel booking - Logged-in users only
router.post('/bookings/:id/cancel', protect, cancelBooking);

module.exports = router;
