const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");
const Hole = require("./Hole");

const LocationHistory = sequelize.define(
  "LocationHistory",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    position: {
      type: DataTypes.GEOGRAPHY("POINT", 4326),
      allowNull: false,
    },
    currentHoleId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: "holes",
        key: "id",
      },
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    eventType: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "location_history",
    timestamps: false,
  }
);

module.exports = LocationHistory;
