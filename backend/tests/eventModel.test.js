
const mongoose = require('mongoose');
const Event = require('../src/models/Event');

describe('Event Model', () => {
  test('should create an event with valid data', () => {
    const event = new Event({
      eventCode: 'EVT101',
      name: 'Tech Conference',
      venue: 'Bhopal',
      category: 'Technology',
      dateTime: new Date('2027-01-15T10:00:00'),
      price: 500,
      availableSeats: 100
    });

    const error = event.validateSync();

    expect(error).toBeUndefined();
    expect(event.eventCode).toBe('EVT101');
  });

  test('should reject an event without event code', () => {
    const event = new Event({
      name: 'Tech Conference',
      venue: 'Bhopal',
      category: 'Technology',
      dateTime: new Date('2027-01-15T10:00:00'),
      price: 500,
      availableSeats: 100
    });

    const error = event.validateSync();

    expect(error.errors.eventCode).toBeDefined();
  });

  test('should reject negative ticket price', () => {
    const event = new Event({
      eventCode: 'EVT102',
      name: 'Tech Conference',
      venue: 'Bhopal',
      category: 'Technology',
      dateTime: new Date('2027-01-15T10:00:00'),
      price: -100,
      availableSeats: 100
    });

    const error = event.validateSync();

    expect(error.errors.price).toBeDefined();
  });

  test('should reject decimal available seats', () => {
    const event = new Event({
      eventCode: 'EVT103',
      name: 'Tech Conference',
      venue: 'Bhopal',
      category: 'Technology',
      dateTime: new Date('2027-01-15T10:00:00'),
      price: 500,
      availableSeats: 10.5
    });

    const error = event.validateSync();

    expect(error.errors.availableSeats).toBeDefined();
  });
});
