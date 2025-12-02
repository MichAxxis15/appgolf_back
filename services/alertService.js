const { Alert } = require('../models');

async function createAlert({ userId, message }) {
  try {
    const alert = await Alert.create({
      userId,
      message,
      createdAt: new Date(),
      read: false,
    });
    return alert;
  } catch (error) {
    console.error('Error creating alert:', error);
    throw error;
  }
}

async function markAlertAsRead(alertId) {
  try {
    const alert = await Alert.findByPk(alertId);
    if (!alert) throw new Error('Alert not found');
    await alert.update({ read: true });
    return alert;
  } catch (error) {
    console.error('Error marking alert as read:', error);
    throw error;
  }
}

async function getAlertsByUser(userId) {
  return await Alert.findAll({ where: { userId } });
}

module.exports = {
  createAlert,
  markAlertAsRead,
  getAlertsByUser,
};
