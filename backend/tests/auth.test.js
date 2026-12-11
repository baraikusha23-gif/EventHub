
const request = require('supertest');
const mongoose = require('mongoose');
const os = require('os');
const app = require('../src/app');

describe('Authentication API', () => {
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

  afterAll(async () => {
    await mongoose.disconnect();
  }, 15000);

  test('should return 400 if registration fields are missing', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBeDefined();
  });

  test('should return 400 if login fields are missing', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBeDefined();
  });

  test('should register a new user successfully', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        firstName: 'Test',
        surname: 'User',
        email: `test${Date.now()}@example.com`,
        password: 'password123'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe('Registration successful');
    expect(response.body.user.email).toBeDefined();
  });
});

