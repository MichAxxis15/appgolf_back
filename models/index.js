const { Sequelize } = require('sequelize');
const config = require('../config/db'); // archivo que exporta la instancia de Sequelize

const User = require('./User');
const Field = require('./Field');
const Hole = require('./Hole');
const Game = require('./Game');
const Alert = require('./Alert');
const Role = require('./Role');
const LiveLocation = require('./LiveLocation');

const sequelize = config; // ya creada

Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId' });

User.hasMany(LiveLocation, { foreignKey: 'userId' });
LiveLocation.belongsTo(User, { foreignKey: 'userId' });

Hole.hasMany(LiveLocation, { foreignKey: 'currentHoleId' });
LiveLocation.belongsTo(Hole, { foreignKey: 'currentHoleId' });

Field.hasMany(Hole, { foreignKey: 'fieldId' });
Hole.belongsTo(Field, { foreignKey: 'fieldId' });

Field.hasMany(Game, { foreignKey: 'fieldId' });
Game.belongsTo(Field, { foreignKey: 'fieldId' });

User.hasMany(Alert, { foreignKey: 'userId' });
Alert.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  User,
  Field,
  Hole,
  LiveLocation,
  Game,
  Alert,
  Role,
};
