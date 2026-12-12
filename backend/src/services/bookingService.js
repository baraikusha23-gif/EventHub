
const Booking = require('../models/Booking');
const Event = require('../models/Event');

async function bookTickets(userId, eventId, ticketCount) {
  if (!Number.isInteger(ticketCount) || ticketCount < 1) {
    throw new Error('Ticket count must be a positive integer');
  }

  const event = await Event.findOneAndUpdate(
    {
      _id: eventId,
      dateTime: { $gt: new Date() },
      availableSeats: { $gte: ticketCount }
    },
    {
      $inc: { availableSeats: -ticketCount }
    },
    { new: true }
  );

  if (!event) {
    throw new Error(
      'Event not found, past event, or insufficient seats'
    );
  }

  try {
    const booking = await Booking.create({
      user: userId,
      event: eventId,
      ticketCount,
      totalPrice: event.price * ticketCount,
      status: 'confirmed'
    });

    return booking;
  } catch (error) {
    await Event.findByIdAndUpdate(eventId, {
      $inc: { availableSeats: ticketCount }
    });

    throw error;
  }
}

async function cancelBooking(bookingId, userId) {
  const booking = await Booking.findOne({
    _id: bookingId,
    user: userId
  }).populate('event');

  if (!booking) {
    throw new Error(
      'Booking not found or you are not authorized to cancel it'
    );
  }

  if (booking.status !== 'confirmed') {
    throw new Error('Booking has already been cancelled');
  }

  if (booking.event.dateTime <= new Date()) {
    throw new Error('Cannot cancel booking after event has started');
  }

  const cancelledBooking = await Booking.findOneAndUpdate(
    {
      _id: bookingId,
      user: userId,
      status: 'confirmed'
    },
    {
      $set: { status: 'cancelled' }
    },
    { new: true }
  );

  if (!cancelledBooking) {
    throw new Error('Booking has already been cancelled');
  }

  await Event.findByIdAndUpdate(
    booking.event._id,
    {
      $inc: { availableSeats: booking.ticketCount }
    }
  );

  return cancelledBooking;
}

async function getMyBookings(userId) {
  return await Booking.find({
    user: userId
  })
    .populate('event')
    .sort({ bookedAt: -1 });
}

function isValidTicketCount(ticketCount, availableSeats) {
  return (
    Number.isInteger(ticketCount) &&
    ticketCount >= 1 &&
    ticketCount <= availableSeats
  );
}

module.exports = {
  isValidTicketCount,
  bookTickets,
  cancelBooking,
  getMyBookings
};
