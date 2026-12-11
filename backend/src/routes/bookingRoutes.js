
const express = require('express');

const router = express.Router();

const {
  bookTickets,
  cancelBooking
} = require('../controllers/bookingController');

const { protect } = require('../middlewares/authMiddleware');

// Book tickets - Logged-in users only
router.post('/events/:id/book', protect, bookTickets);

// Cancel booking - Logged-in users only
router.post('/bookings/:id/cancel', protect, cancelBooking);

module.exports = router;
