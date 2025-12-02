const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Field = sequelize.define(
  "Field",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    boundary: {
      type: DataTypes.GEOGRAPHY("POLYGON", 4326),
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "fields",
    timestamps: false,
  }
);

module.exports = Field;
