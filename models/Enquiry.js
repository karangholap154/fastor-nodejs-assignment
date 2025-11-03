import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Enquiry = sequelize.define("Enquiry", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  course_interest: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  claimed_by: {
    type: DataTypes.INTEGER,
    allowNull: true, // null means public
  },
});
