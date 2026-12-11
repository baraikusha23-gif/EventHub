
const express = require('express');

const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

// Create an event
router.post('/', createEvent);

// Search events
router.get('/search', searchEvents);

// Get all events
router.get('/', getAllEvents);

// Get event by ID
router.get('/:id', getEventById);

// Update an event
router.put('/:id', updateEvent);

// Delete an event
router.delete('/:id', deleteEvent);

module.exports = router;
