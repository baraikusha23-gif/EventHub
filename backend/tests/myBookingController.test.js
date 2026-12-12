

const request = require('supertest');
const express = require('express');

const bookingController = require('../src/controllers/bookingController');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/services/bookingService');

const app = express();
app.use(express.json());

// Simulate logged-in user for controller testing
app.use((req, res, next) => {
  req.user = { id: 'user123' };
  next();
});

app.get('/api/bookings/me', (req, res) =>
  bookingController.getMyBookings(req, res)
);

describe('My Bookings Controller', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should return all bookings successfully', async () => {
    bookingService.getMyBookings.mockResolvedValue([
      {
        _id: 'booking123',
        ticketCount: 2,
        totalPrice: 1000,
        status: 'confirmed'
      }
    ]);

    const response = await request(app)
      .get('/api/bookings/me');

    expect(response.status).toBe(200);
    expect(response.body.bookings).toHaveLength(1);
    expect(response.body.bookings[0].totalPrice).toBe(1000);
    expect(bookingService.getMyBookings).toHaveBeenCalledWith('user123');
  });

  test('should return empty array if no bookings exist', async () => {
    bookingService.getMyBookings.mockResolvedValue([]);

    const response = await request(app)
      .get('/api/bookings/me');

    expect(response.status).toBe(200);
    expect(response.body.bookings).toEqual([]);
  });

  test('should return 400 if service fails', async () => {
    bookingService.getMyBookings.mockRejectedValue(
      new Error('Unable to fetch bookings')
    );

    const response = await request(app)
      .get('/api/bookings/me');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Unable to fetch bookings');
  });
});
