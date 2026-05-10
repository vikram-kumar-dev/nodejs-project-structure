import emailQueue from "../infrastructure/queue/email.queue.js";
import logger from "../infrastructure/monitoring/logger/logger.js";
import redisConnection from "../infrastructure/cache/redis/redis.client.js";
import main from "../main.js";

beforeAll(() => {
  process.env.NODE_ENV = "test";
});

afterAll(async () => {
  try {
    // Close BullMQ queue safely
    if (emailQueue) {
      await emailQueue.close();
    }

    // Close Redis safely
    if (redisConnection && redisConnection.status === "ready") {
      await redisConnection.disconnect();
    }

    // Avoid noisy logs in tests
    if (process.env.NODE_ENV != "test") {
      logger.info("Test environment cleaned up");
    }

    // Close the server
    if (main && main.close) {
      await new Promise((resolve, reject) => {
        main.close((err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
  } catch (error) {
    console.error("Test cleanup error:", error.message);
  }
});
