const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const LiveLocation = sequelize.define(
  "LiveLocation",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
    position: {
      type: DataTypes.GEOGRAPHY("POINT", 4326),
      allowNull: false,
    },
    currentHoleId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: "holes", key: "id" },
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "live_locations",
    timestamps: false,
  }
);

module.exports = LiveLocation;
