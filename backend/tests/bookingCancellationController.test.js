const request = require('supertest');
const express = require('express');

const bookingController = require('../src/controllers/bookingController');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/services/bookingService');

const app = express();
app.use(express.json());

app.post('/api/bookings/:id/cancel', (req, res) =>
  bookingController.cancelBooking(req, res)
);

describe('Booking Cancellation Controller', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should cancel booking successfully', async () => {
    bookingService.cancelBooking.mockResolvedValue({
      _id: 'booking123',
      status: 'cancelled',
      ticketCount: 2
    });

    const response = await request(app)
      .post('/api/bookings/booking123/cancel');

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Booking cancelled successfully');
    expect(response.body.booking.status).toBe('cancelled');
  });

  test('should return error if cancellation fails', async () => {
    bookingService.cancelBooking.mockRejectedValue(
      new Error('Booking has already been cancelled')
    );

    const response = await request(app)
      .post('/api/bookings/booking123/cancel');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      'Booking has already been cancelled'
    );
  });
});