const locationService = require('../services/locationService');

async function logLocation(req, res, next) {
  try {
    const location = await locationService.logLocationUpdate(req.body);
    res.status(201).json({ success: true, data: location });
  } catch (err) {
    next(err);
  }
}

async function getLocationsByUser(req, res, next) {
  try {
    const locations = await locationService.getLocationsByUser(req.params.userId);
    res.json({ success: true, data: locations });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  logLocation,
  getLocationsByUser,
};
