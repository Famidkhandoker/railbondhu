const router = require('express').Router();
const { getDepartures } = require('../controllers/departureController');

router.get('/', getDepartures);

module.exports = router;
