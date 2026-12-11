const mongoose = require('mongoose');
const Booking = require('../src/models/Booking');
const Event = require('../src/models/Event');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/models/Booking');
jest.mock('../src/models/Event');

describe('Booking Cancellation Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should reject cancellation if booking does not exist', async () => {
    Booking.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(null)
    });

    await expect(
      bookingService.cancelBooking('booking123', 'user123')
    ).rejects.toThrow(
      'Booking not found or you are not authorized to cancel it'
    );
  });

  test('should reject cancellation if booking is already cancelled', async () => {
    const booking = {
      status: 'cancelled',
      event: {
        dateTime: new Date(Date.now() + 86400000)
      }
    };

    Booking.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(booking)
    });

    await expect(
      bookingService.cancelBooking('booking123', 'user123')
    ).rejects.toThrow('Booking has already been cancelled');
  });

  test('should reject cancellation after event has started', async () => {
    const booking = {
      status: 'confirmed',
      event: {
        dateTime: new Date(Date.now() - 86400000)
      }
    };

    Booking.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(booking)
    });

    await expect(
      bookingService.cancelBooking('booking123', 'user123')
    ).rejects.toThrow('Cannot cancel booking after event has started');
  });

  test('should cancel booking and return seats to event', async () => {
    const eventId = new mongoose.Types.ObjectId();

    const booking = {
      status: 'confirmed',
      event: {
        _id: eventId,
        dateTime: new Date(Date.now() + 86400000)
      },
      ticketCount: 2
    };

    Booking.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(booking)
    });

    Booking.findOneAndUpdate.mockResolvedValue({
      ...booking,
      status: 'cancelled'
    });

    Event.findByIdAndUpdate.mockResolvedValue({
      availableSeats: 10
    });

    const result = await bookingService.cancelBooking(
      'booking123',
      'user123'
    );

    expect(result.status).toBe('cancelled');

    expect(Event.findByIdAndUpdate).toHaveBeenCalledWith(
      eventId,
      { $inc: { availableSeats: 2 } }
    );
  });

  test('should reject cancellation if another request already cancelled it', async () => {
    const booking = {
      status: 'confirmed',
      event: {
        dateTime: new Date(Date.now() + 86400000)
      },
      ticketCount: 2
    };

    Booking.findOne.mockReturnValue({
      populate: jest.fn().mockResolvedValue(booking)
    });

    Booking.findOneAndUpdate.mockResolvedValue(null);

    await expect(
      bookingService.cancelBooking('booking123', 'user123')
    ).rejects.toThrow('Booking has already been cancelled');
  });
});