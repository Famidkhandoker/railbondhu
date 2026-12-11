const Departure = require('../models/Departure');

// GET /api/departures?station=Kamalapur
exports.getDepartures = async (req, res) => {
  try {
    const station = req.query.station || 'Kamalapur';
    const rows = await Departure.find({ station, active: true }).sort({ time: 1 }).lean();

    const departures = rows.map((d) => ({
      id: d._id,
      time: d.time,
      train: d.trainName,
      to: d.to,
      seatsLeft: d.seatsLeft,
      status: d.seatsLeft === 0 ? 'soldout' : d.seatsLeft <= 10 ? 'low' : 'available',
    }));

    res.json({ station, updatedAt: new Date().toISOString(), departures });
  } catch (err) {
    res.status(500).json({ message: 'Could not load departures', error: err.message });
  }
};
