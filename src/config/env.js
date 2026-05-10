import dotenv from "dotenv";

dotenv.config({ quiet: true });

const config = {
  NODE_ENV: process.env.NODE_ENV || "development",
  APP_HOST: process.env.APP_HOST || "http://localhost:5000",
  PORT: process.env.PORT || 3000,
  PASSWORD_SALT_ROUNDS: parseInt(process.env.PASSWORD_SALT_ROUNDS) || 10,
  OTP_PASSWORD_LENGTH: parseInt(process.env.OTP_PASSWORD_LENGTH) || 6,
  OTP_EXPIRATION_MINUTES: parseInt(process.env.OTP_EXPIRATION_MINUTES) || 10,
  DB_TYPE: process.env.DB_TYPE,
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USERNAME,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_HOST: process.env.DB_HOST,
  DB_PORT: parseInt(process.env.DB_PORT) || 5432,

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,

  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN,

  REDIS_URL: process.env.REDIS_URL,
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: parseInt(process.env.REDIS_PORT) || 6379,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,

  CORS_ORIGIN: process.env.CORS_ORIGIN,

  LOG_FOLDER: process.env.LOG_FOLDER || "logs",
  LOG_LEVEL: process.env.LOG_LEVEL,

  EMAIL_DRIVER: process.env.EMAIL_DRIVER,
  EMAIL_HOST: process.env.EMAIL_HOST,
  EMAIL_PORT: parseInt(process.env.EMAIL_PORT) || 587,
  EMAIL_SECURE: process.env.EMAIL_SECURE,
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  EMAIL_FROM_ADDRESS: process.env.EMAIL_FROM_ADDRESS,

  SWAGGER_TITLE: process.env.SWAGGER_TITLE,
  SWAGGER_DESCRIPTION: process.env.SWAGGER_DESCRIPTION,
  SWAGGER_VERSION: process.env.SWAGGER_VERSION,
  SWAGGER_HOST: process.env.SWAGGER_HOST,
  SWAGGER_BASE_PATH: process.env.SWAGGER_BASE_PATH,

  FILE_UPLOAD_DIR: process.env.FILE_UPLOAD_DIR || "uploads",

  INSPECTOR_HOST: process.env.INSPECTOR_HOST || "localhost",
  INSPECTOR_PORT: parseInt(process.env.INSPECTOR_PORT) || 9229,
};

export default config;
