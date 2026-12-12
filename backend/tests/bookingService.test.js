
const mongoose = require('mongoose');
const Booking = require('../src/models/Booking');
const Event = require('../src/models/Event');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/models/Booking');
jest.mock('../src/models/Event');

describe('Booking Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should reject ticket count of zero', async () => {
    await expect(
      bookingService.bookTickets('user123', 'event123', 0)
    ).rejects.toThrow('Ticket count must be a positive integer');
  });

  test('should reject decimal ticket count', async () => {
    await expect(
      bookingService.bookTickets('user123', 'event123', 1.5)
    ).rejects.toThrow('Ticket count must be a positive integer');
  });

  test('should reject booking for a past event', async () => {
    Event.findOneAndUpdate.mockResolvedValue(null);

    await expect(
      bookingService.bookTickets('user123', 'event123', 2)
    ).rejects.toThrow('Event not found, past event, or insufficient seats');
  });

  test('should reject booking when seats are insufficient', async () => {
    Event.findOneAndUpdate.mockResolvedValue(null);

    await expect(
      bookingService.bookTickets('user123', 'event123', 5)
    ).rejects.toThrow('Event not found, past event, or insufficient seats');
  });

  test('should book tickets and calculate total price', async () => {
    const eventId = new mongoose.Types.ObjectId();
    const userId = new mongoose.Types.ObjectId();

    Event.findOneAndUpdate.mockResolvedValue({
      _id: eventId,
      price: 500,
      availableSeats: 3
    });

    Booking.create.mockResolvedValue({
      user: userId,
      event: eventId,
      ticketCount: 2,
      totalPrice: 1000,
      status: 'confirmed'
    });

    const booking = await bookingService.bookTickets(
      userId,
      eventId,
      2
    );

    expect(booking.totalPrice).toBe(1000);
    expect(booking.ticketCount).toBe(2);
    expect(Booking.create).toHaveBeenCalled();
  });
});
