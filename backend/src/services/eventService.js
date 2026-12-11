
const Event = require('../models/Event');

async function createEvent(eventData) {
  const event = new Event(eventData);
  return await event.save();
}

async function getAllEvents() {
  return await Event.find().sort({ dateTime: 1 });
}

async function getEventById(eventId) {
  return await Event.findById(eventId);
}

async function searchEvents(searchText) {
  return await Event.find({
    $or: [
      { name: { $regex: searchText, $options: 'i' } },
      { category: { $regex: searchText, $options: 'i' } },
      { venue: { $regex: searchText, $options: 'i' } }
    ]
  }).sort({ dateTime: 1 });
}

async function updateEvent(eventId, updateData) {
  return await Event.findByIdAndUpdate(
    eventId,
    updateData,
    { new: true, runValidators: true }
  );
}

async function deleteEvent(eventId) {
  return await Event.findByIdAndDelete(eventId);
}

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent
};
