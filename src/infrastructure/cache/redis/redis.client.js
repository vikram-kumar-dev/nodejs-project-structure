import Redis from "ioredis";
import config from "../../../config/env.js";
import logger from "../../monitoring/logger/logger.js";

const redisOptions = {
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  retryDelayOnFailover: 100,
  retryDelayOnClusterDown: 300,
  connectTimeout: 10000,
  lazyConnect: true, // Don't connect immediately
  maxRetriesPerRequest: null,
};

// Add password if provided
if (config.REDIS_PASSWORD) {
  redisOptions.password = config.REDIS_PASSWORD;
}

const redisConnection = new Redis(redisOptions);

// Handle connection events
redisConnection.on("connect", () => {
  logger.info("✓ Redis connected successfully");
});

redisConnection.on("ready", () => {
  logger.info("✓ Redis ready to accept commands");
});

redisConnection.on("error", (err) => {
  logger.info("✗ Redis connection error:", err.message);
  // Don't exit the process - let the queue handle gracefully
});

redisConnection.on("close", () => {
  logger.info("✗ Redis connection closed");
});

redisConnection.on("reconnecting", () => {
  logger.info("⟳ Redis reconnecting...");
});

export default redisConnection;
