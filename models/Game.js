const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Field = require("./Field");

const Game = sequelize.define(
  "Game",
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
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "games",
    timestamps: false,
  }
);

Game.belongsTo(Field, { foreignKey: "fieldId" });

module.exports = Game;
