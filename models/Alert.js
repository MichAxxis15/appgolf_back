const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Alert = sequelize.define(
  "Alert",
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
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "alerts",
    timestamps: false,
  }
);

Alert.belongsTo(User, { foreignKey: "userId" });

module.exports = Alert;
