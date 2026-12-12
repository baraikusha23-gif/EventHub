
require('dotenv').config();

const request = require('supertest');
const mongoose = require('mongoose');
const os = require('os');
const jwt = require('jsonwebtoken');

const app = require('../src/app');
const Event = require('../src/models/Event');
const User = require('../src/models/User');

jest.setTimeout(30000);

describe('Add Seats API', () => {
  let adminToken;
  let eventId;

  beforeAll(async () => {
    await mongoose.connect(
      'mongodb://127.0.0.1:27017/eventTicketBookingTest',
      {
        serverSelectionTimeoutMS: 10000,
        runtimeAdapters: {
          os: os
        }
      }
    );
  }, 15000);

  beforeEach(async () => {
    await Event.deleteMany({});
    await User.deleteMany({});

    const admin = await User.create({
      firstName: 'Test',
      surname: 'Admin',
      email: 'admin-addseats@test.com',
      password: 'password123',
      role: 'admin'
    });

    adminToken = jwt.sign(
      { id: admin._id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const event = await Event.create({
      eventCode: 'ADD001',
      name: 'Test Music Event',
      venue: 'Bhopal',
      category: 'Music',
      dateTime: new Date(Date.now() + 86400000),
      price: 500,
      availableSeats: 10
    });

    eventId = event._id;
  });

  afterAll(async () => {
    await mongoose.disconnect();
  }, 15000);

  test('admin can add seats to an event', async () => {
    const response = await request(app)
      .post(`/api/events/${eventId}/add-seats`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ seats: 5 });

    expect(response.status).toBe(200);
    expect(response.body.event.availableSeats).toBe(15);
  });
});
