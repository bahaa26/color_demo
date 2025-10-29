import { Sequelize } from "sequelize";

const sequelize = new Sequelize("color_demo", "root", "", {
  host: "127.0.0.1",
  dialect: "mysql",
  logging: false, // disable SQL logs
});

export default sequelize;