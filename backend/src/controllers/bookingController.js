
const bookingService = require('../services/bookingService');

async function bookTickets(req, res) {
  try {
    const { ticketCount } = req.body;
    const userId = req.user ? req.user.id : req.body.userId;

    const booking = await bookingService.bookTickets(
      userId,
      req.params.id,
      ticketCount
    );

    return res.status(201).json({
      message: 'Tickets booked successfully',
      booking
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function cancelBooking(req, res) {
  try {
    const userId = req.user?.id || req.body?.userId;

    const booking = await bookingService.cancelBooking(
      req.params.id,
      userId
    );

    return res.status(200).json({
      message: 'Booking cancelled successfully',
      booking
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function getMyBookings(req, res) {
  try {
    const userId = req.user.id;

    const bookings = await bookingService.getMyBookings(userId);

    return res.status(200).json({
      bookings
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

module.exports = {
  bookTickets,
  cancelBooking,
  getMyBookings
};
