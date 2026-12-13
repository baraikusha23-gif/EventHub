
const mongoose = require('mongoose');
const { randomUUID } = require('crypto');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true
    },

    ticketCode: {
      type: String,
      unique: true,
      default: () => randomUUID()
    },

    ticketCount: {
      type: Number,
      required: true,
      min: [1, 'Ticket count must be at least 1'],
      validate: {
        validator: Number.isInteger,
        message: 'Ticket count must be an integer'
      }
    },

    totalPrice: {
      type: Number,
      required: true,
      min: [0, 'Total price cannot be negative']
    },

    bookedAt: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: ['confirmed', 'cancelled'],
      default: 'confirmed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
