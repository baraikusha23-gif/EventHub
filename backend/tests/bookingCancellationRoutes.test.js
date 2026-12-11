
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

describe('Booking Cancellation Routes', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/bookings/:id/cancel should cancel booking', async () => {
    bookingController.cancelBooking.mockImplementation((req, res) => {
      res.status(200).json({
        message: 'Booking cancelled successfully'
      });
    });

    const response = await request(app)
      .post('/api/bookings/booking123/cancel')
      .set('Authorization', `Bearer ${userToken}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe(
      'Booking cancelled successfully'
    );
  });

  test('should reject cancellation without authentication', async () => {
    const response = await request(app)
      .post('/api/bookings/booking123/cancel');

    expect(response.status).toBe(401);
  });
});
