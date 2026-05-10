import winston from "winston";
import path from "path";
import fs from "fs";
import config from "../../../config/env.js";

if (!fs.existsSync(config.LOG_FOLDER)) {
  fs.mkdirSync(config.LOG_FOLDER);
}

const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: "YYYY-MM-DD HH:mm:ss",
  }),
  winston.format.errors({
    stack: true,
  }),
  winston.format.splat(),
  winston.format.json(),
);

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({
    format: "YYYY-MM-DD HH:mm:ss",
  }),
  winston.format.printf(({ level, message, timestamp, stack }) => {
    return `${timestamp} [${level}]: ${stack || message}`;
  }),
);

const logger = winston.createLogger({
  level: config.NODE_ENV == "test" ? "silent" : config.LOG_LEVEL || "info",

  format: logFormat,

  defaultMeta: {
    service: "auth-service",
  },

  transports: [
    // Error logs
    new winston.transports.File({
      filename: path.join(config.LOG_FOLDER, "error.log"),
      level: "error",
    }),

    // Combined logs
    new winston.transports.File({
      filename: path.join(config.LOG_FOLDER, "combined.log"),
    }),
  ],
});

if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: consoleFormat,
    }),
  );
}

export default logger;
