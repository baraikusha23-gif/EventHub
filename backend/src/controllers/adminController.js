
const Event = require('../models/Event');
const Booking = require('../models/Booking');

async function getDashboardStats(req, res) {
  try {
    const [
      totalEvents,
      totalBookings,
      availableSeats,
      revenueResult
    ] = await Promise.all([
      Event.countDocuments(),

      Booking.countDocuments({ status: 'confirmed' }),

      Event.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: '$availableSeats' }
          }
        }
      ]),

      Booking.aggregate([
        { $match: { status: 'confirmed' } },
        {
          $group: {
            _id: null,
            total: { $sum: '$totalPrice' }
          }
        }
      ])
    ]);

    return res.status(200).json({
      totalEvents,
      totalBookings,
      availableSeats: availableSeats[0]?.total || 0,
      bookingRevenue: revenueResult[0]?.total || 0
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

module.exports = { getDashboardStats };
