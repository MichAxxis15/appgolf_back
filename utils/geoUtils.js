const { sequelize } = require('../models');

async function isPointInPolygon(lng, lat, polygonColumn, tableName, idColumn = 'id') {
  const query = `
    SELECT ${idColumn} FROM ${tableName}
    WHERE ST_Contains(${polygonColumn}, ST_SetSRID(ST_MakePoint($1, $2), 4326))
    LIMIT 1
  `;

  const [result] = await sequelize.query(query, {
    bind: [lng, lat],
  });

  return result.length > 0 ? result[0][idColumn] : null;
}

async function distanceBetweenPoints(lng1, lat1, lng2, lat2) {
  const query = `
    SELECT ST_Distance(
      ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
      ST_SetSRID(ST_MakePoint($3, $4), 4326)::geography
    ) AS distance;
  `;

  const [result] = await sequelize.query(query, {
    bind: [lng1, lat1, lng2, lat2],
  });

  return result[0].distance;
}

module.exports = {
  isPointInPolygon,
  distanceBetweenPoints,
};
