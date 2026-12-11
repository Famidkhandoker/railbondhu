const mongoose = require('mongoose');

const departureSchema = new mongoose.Schema(
  {
    trainName: { type: String, required: true },
    station: { type: String, required: true, default: 'Kamalapur' }, // departing station
    to: { type: String, required: true },
    time: { type: String, required: true }, // "06:15" (24h)
    seatsLeft: { type: Number, required: true, min: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

departureSchema.index({ station: 1, time: 1 });

module.exports = mongoose.model('Departure', departureSchema);
