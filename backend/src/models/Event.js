
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    eventCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    venue: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    dateTime: {
      type: Date,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    availableSeats: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: 'Available seats must be an integer'
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
