import { Sequelize } from "sequelize";
import config from "../../config/env.js";
import logger from "../monitoring/logger/logger.js";

const sequelize = new Sequelize(
  config.DB_NAME,
  config.DB_USER,
  config.DB_PASSWORD,
  {
    host: config.DB_HOST,
    port: config.DB_PORT,
    dialect: config.DB_TYPE,
    logging: false,
  },
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    logger.info("Database connected successfully");
  } catch (error) {
    logger.error("Database connection failed: %o", error);
    process.exit(1);
  }
};

export { sequelize, connectDB };
