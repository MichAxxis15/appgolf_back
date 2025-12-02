const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Field = require("./Field");

const Hole = sequelize.define(
  "Hole",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fieldId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "fields",
        key: "id",
      },
    },
    number: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    teePoint: {
      // start point
      type: DataTypes.GEOGRAPHY("LINESTRING", 4326),
      allowNull: false,
    },
    greenPoint: {
      // end point
      type: DataTypes.GEOGRAPHY("LINESTRING", 4326),
      allowNull: false,
    },
    area: {
      type: DataTypes.GEOGRAPHY("POLYGON", 4326),
      allowNull: true,
    },
    distanceMeters: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    timeLimitMinutes: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "holes",
    timestamps: false,
  }
);

Hole.belongsTo(Field, { foreignKey: "fieldId" });

module.exports = Hole;
