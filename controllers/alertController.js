const alertService = require('../services/alertService');

async function createAlert(req, res, next) {
  try {
    const alert = await alertService.createAlert(req.body);
    res.status(201).json({ success: true, data: alert });
  } catch (err) {
    next(err);
  }
}

async function markAlertRead(req, res, next) {
  try {
    const alert = await alertService.markAlertAsRead(req.params.id);
    res.json({ success: true, data: alert });
  } catch (err) {
    next(err);
  }
}

async function getAlertsByUser(req, res, next) {
  try {
    const alerts = await alertService.getAlertsByUser(req.params.userId);
    res.json({ success: true, data: alerts });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createAlert,
  markAlertRead,
  getAlertsByUser,
};
