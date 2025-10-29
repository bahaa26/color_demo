// backend/models/UserColor.js
import { DataTypes } from "sequelize";
import sequelize from "../sequelize.js";

const UserColor = sequelize.define(
  "UserColor",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    selected_colors: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
  },
  {
    tableName: "user_colors",
    timestamps: false,
  }
);

export default UserColor;
