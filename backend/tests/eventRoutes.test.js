
const request = require('supertest');
const express = require('express');
const jwt = require('jsonwebtoken');
const eventController = require('../src/controllers/eventController');

jest.mock('../src/controllers/eventController');

process.env.JWT_SECRET = 'test_secret_key';

const app = express();
app.use(express.json());

const eventRoutes = require('../src/routes/eventRoutes');
app.use('/api/events', eventRoutes);

const adminToken = jwt.sign(
  { id: 'admin123', role: 'admin' },
  process.env.JWT_SECRET
);

describe('Event Routes', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/events should create an event', async () => {
    eventController.createEvent.mockImplementation((req, res) => {
      res.status(201).json({ message: 'Event created successfully' });
    });

    const response = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Tech Conference' });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Event created successfully');
  });

  test('GET /api/events should return all events', async () => {
    eventController.getAllEvents.mockImplementation((req, res) => {
      res.status(200).json({ events: [] });
    });

    const response = await request(app).get('/api/events');

    expect(response.status).toBe(200);
    expect(response.body.events).toEqual([]);
  });

  test('GET /api/events/search should search events', async () => {
    eventController.searchEvents.mockImplementation((req, res) => {
      res.status(200).json({ events: [] });
    });

    const response = await request(app)
      .get('/api/events/search?q=Technology');

    expect(response.status).toBe(200);
    expect(response.body.events).toEqual([]);
  });

  test('GET /api/events/:id should return an event', async () => {
    eventController.getEventById.mockImplementation((req, res) => {
      res.status(200).json({
        event: { _id: req.params.id, name: 'Tech Conference' }
      });
    });

    const response = await request(app).get('/api/events/123');

    expect(response.status).toBe(200);
    expect(response.body.event._id).toBe('123');
  });

  test('PUT /api/events/:id should update an event', async () => {
    eventController.updateEvent.mockImplementation((req, res) => {
      res.status(200).json({ message: 'Event updated successfully' });
    });

    const response = await request(app)
      .put('/api/events/123')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Updated Event' });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Event updated successfully');
  });

  test('DELETE /api/events/:id should delete an event', async () => {
    eventController.deleteEvent.mockImplementation((req, res) => {
      res.status(200).json({ message: 'Event deleted successfully' });
    });

    const response = await request(app)
      .delete('/api/events/123')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Event deleted successfully');
  });
});
