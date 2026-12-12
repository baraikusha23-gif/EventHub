
const eventService = require('../services/eventService');

async function createEvent(req, res) {
  try {
    const event = await eventService.createEvent(req.body);

    return res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function getAllEvents(req, res) {
  try {
    const events = await eventService.getAllEvents();

    return res.status(200).json({ events });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

async function getEventById(req, res) {
  try {
    const event = await eventService.getEventById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      });
    }

    return res.status(200).json({ event });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function searchEvents(req, res) {
  try {
    const searchText = req.query.q || '';
    const events = await eventService.searchEvents(searchText);

    return res.status(200).json({ events });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

async function updateEvent(req, res) {
  try {
    const event = await eventService.updateEvent(
      req.params.id,
      req.body
    );

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      });
    }

    return res.status(200).json({
      message: 'Event updated successfully',
      event
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function deleteEvent(req, res) {
  try {
    const event = await eventService.deleteEvent(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      });
    }

    return res.status(200).json({
      message: 'Event deleted successfully'
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

// Add seats to an event
async function addSeats(req, res) {
  try {
    const seats = req.body.seats;

    const event = await eventService.addSeats(
      req.params.id,
      seats
    );

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      });
    }

    return res.status(200).json({
      message: 'Seats added successfully',
      event
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent,
  addSeats
};
