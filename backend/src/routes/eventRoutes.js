
const express = require('express');

const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent,
  addSeats
} = require('../controllers/eventController');

const {
  protect,
  adminOnly
} = require('../middlewares/authMiddleware');

// Create event - Admin only
router.post('/', protect, adminOnly, createEvent);

// Search events - Public
router.get('/search', searchEvents);

// Get all events - Public
router.get('/', getAllEvents);

// Add seats - Admin only
router.post('/:id/add-seats', protect, adminOnly, addSeats);

// Get event by ID - Public
router.get('/:id', getEventById);

// Update event - Admin only
router.put('/:id', protect, adminOnly, updateEvent);

// Delete event - Admin only
router.delete('/:id', protect, adminOnly, deleteEvent);

module.exports = router;
