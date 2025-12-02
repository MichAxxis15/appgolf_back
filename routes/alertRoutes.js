const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

router.post('/', alertController.createAlert);

router.put('/:id/read', alertController.markAlertRead);

router.get('/user/:userId', alertController.getAlertsByUser);

module.exports = router;
