const holeService = require('../services/holeService');

async function getHoles(req, res, next) {
  try {
    const { fieldId } = req.query;
    let holes;
    if (fieldId) {
      holes = await holeService.getHolesByField(fieldId);
    } else {
      holes = await holeService.getAllHoles();
    }
    res.json({ success: true, data: holes });
  } catch (err) {
    next(err);
  }
}

async function getHole(req, res, next) {
  try {
    const hole = await holeService.getHoleById(req.params.id);
    if (!hole) return res.status(404).json({ success: false, message: 'Hole not found' });
    res.json({ success: true, data: hole });
  } catch (err) {
    next(err);
  }
}

async function createHole(req, res, next) {
  try {
    const hole = await holeService.createHole(req.body);
    res.status(201).json({ success: true, data: hole });
  } catch (err) {
    next(err);
  }
}

async function updateHole(req, res, next) {
  try {
    const hole = await holeService.updateHole(req.params.id, req.body);
    res.json({ success: true, data: hole });
  } catch (err) {
    next(err);
  }
}

async function deleteHole(req, res, next) {
  try {
    await holeService.deleteHole(req.params.id);
    res.json({ success: true, message: 'Hole deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getHoles,
  getHole,
  createHole,
  updateHole,
  deleteHole,
};
