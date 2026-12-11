const mongoose = require('mongoose');
const Booking = require('../src/models/Booking');

describe('Booking Model Validation', () => {
  test('should create a valid booking', () => {
    const booking = new Booking({
      user: new mongoose.Types.ObjectId(),
      event: new mongoose.Types.ObjectId(),
      ticketCount: 2,
      totalPrice: 1000,
      status: 'confirmed'
    });

    const error = booking.validateSync();

    expect(error).toBeUndefined();
  });

  test('should reject ticket count less than 1', () => {
    const booking = new Booking({
      user: new mongoose.Types.ObjectId(),
      event: new mongoose.Types.ObjectId(),
      ticketCount: 0,
      totalPrice: 1000
    });

    const error = booking.validateSync();

    expect(error.errors.ticketCount).toBeDefined();
  });

  test('should reject negative total price', () => {
    const booking = new Booking({
      user: new mongoose.Types.ObjectId(),
      event: new mongoose.Types.ObjectId(),
      ticketCount: 2,
      totalPrice: -100
    });

    const error = booking.validateSync();

    expect(error.errors.totalPrice).toBeDefined();
  });

  test('should reject invalid booking status', () => {
    const booking = new Booking({
      user: new mongoose.Types.ObjectId(),
      event: new mongoose.Types.ObjectId(),
      ticketCount: 2,
      totalPrice: 1000,
      status: 'invalid'
    });

    const error = booking.validateSync();

    expect(error.errors.status).toBeDefined();
  });
});
