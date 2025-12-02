const express = require('express');
const router = express.Router();
const holeController = require('../controllers/holeController');

router.get('/', holeController.getHoles);
router.get('/:id', holeController.getHole);
router.post('/', holeController.createHole);
router.put('/:id', holeController.updateHole);
router.delete('/:id', holeController.deleteHole);

module.exports = router;
