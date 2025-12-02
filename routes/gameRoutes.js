const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');

router.post('/', gameController.createGame);

router.put('/:id/end', gameController.endGame);

router.get('/field/:fieldId', gameController.getGamesByField);

module.exports = router;
