const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');

router.post('/', locationController.logLocation);

router.get('/:userId', locationController.getLocationsByUser);

module.exports = router;
