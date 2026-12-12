
const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const bookingController = require('../src/controllers/bookingController');

jest.mock('../src/controllers/bookingController');

process.env.JWT_SECRET = 'test_secret_key';

const app = express();
app.use(express.json());

const bookingRoutes = require('../src/routes/bookingRoutes');
app.use('/api', bookingRoutes);

const userToken = jwt.sign(
  { id: 'user123', role: 'user' },
  process.env.JWT_SECRET
);

describe('Booking Routes', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/events/:id/book should book tickets', async () => {
    bookingController.bookTickets.mockImplementation((req, res) => {
      res.status(201).json({
        message: 'Tickets booked successfully'
      });
    });

    const response = await request(app)
      .post('/api/events/event123/book')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ ticketCount: 2 });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Tickets booked successfully');
  });

  test('should reject booking without authentication', async () => {
    const response = await request(app)
      .post('/api/events/event123/book')
      .send({ ticketCount: 2 });

    expect(response.status).toBe(401);
  });
});
