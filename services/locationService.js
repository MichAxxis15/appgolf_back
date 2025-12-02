const { LiveLocation, User } = require('../models');
const geoUtils = require('../utils/geoUtils');

async function logLocationUpdate({ userId, lat, lng }) {
  try {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');

    const currentHoleId = await geoUtils.isPointInPolygon(
      lng,
      lat,
      'area',
      'holes'
    );

    const location = await LiveLocation.create({
      userId,
      position: { type: 'Point', coordinates: [lng, lat] },
      currentHoleId,
      timestamp: new Date(),
    });

    return location;
  } catch (error) {
    console.error('Error in logLocationUpdate:', error);
    throw error;
  }
}

async function getLocationsByUser(userId) {
  return await LiveLocation.findAll({ where: { userId } });
}

module.exports = {
  logLocationUpdate,
  getLocationsByUser,
};
