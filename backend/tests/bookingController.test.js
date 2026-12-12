
const request = require('supertest');
const express = require('express');
const bookingController = require('../src/controllers/bookingController');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/services/bookingService');

const app = express();
app.use(express.json());

app.post('/api/events/:id/book', (req, res) =>
  bookingController.bookTickets(req, res)
);

describe('Booking Controller', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should book tickets successfully', async () => {
    bookingService.bookTickets.mockResolvedValue({
      _id: 'booking123',
      ticketCount: 2,
      totalPrice: 1000,
      status: 'confirmed'
    });

    const response = await request(app)
      .post('/api/events/event123/book')
      .send({ ticketCount: 2 });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Tickets booked successfully');
    expect(response.body.booking.totalPrice).toBe(1000);
  });

  test('should return 400 if booking fails', async () => {
    bookingService.bookTickets.mockRejectedValue(
      new Error('Insufficient seats')
    );

    const response = await request(app)
      .post('/api/events/event123/book')
      .send({ ticketCount: 5 });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Insufficient seats');
  });
});
