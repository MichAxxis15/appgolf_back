const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Role = sequelize.define('Role', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  status: { 
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  }
}, {
  tableName: 'roles',
  timestamps: false,
});

module.exports = Role;
