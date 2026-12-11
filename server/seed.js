require('dotenv').config();
const mongoose = require('mongoose');
const Departure = require('./models/Departure');

const data = [
  { trainName: 'Parjotak Express',     to: 'Cox\'s Bazar', time: '06:15', seatsLeft: 212 },
  { trainName: 'Parabat Express',      to: 'Sylhet',       time: '06:40', seatsLeft: 88 },
  { trainName: 'Sonar Bangla Express', to: 'Chattogram',   time: '07:00', seatsLeft: 9 },
  { trainName: 'Silk City Express',    to: 'Rajshahi',     time: '14:45', seatsLeft: 140 },
  { trainName: 'Subarna Express',      to: 'Chattogram',   time: '16:30', seatsLeft: 0 },
  { trainName: 'Cox\'s Bazar Express', to: 'Cox\'s Bazar', time: '22:30', seatsLeft: 42 },
].map((d) => ({ ...d, station: 'Kamalapur' }));

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Departure.deleteMany({});
  await Departure.insertMany(data);
  console.log(`Seeded ${data.length} departures`);
  await mongoose.disconnect();
})();
