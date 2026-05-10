import { Queue } from "bullmq";
import redisConnection from "../cache/redis/redis.client.js";
import logger from "../monitoring/logger/logger.js";

let emailQueue = null;

if (process.env.NODE_ENV !== "test") {
  try {
    emailQueue = new Queue("email", {
      connection: redisConnection,
      defaultJobOptions: {
        removeOnComplete: 10, // Keep only 10 completed jobs
        removeOnFail: 5, // Keep only 5 failed jobs
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 2000,
        },
      },
    });

    // Handle queue events
    emailQueue.on("error", (error) => {
      logger.error("Email queue error:", error.message);
    });

    emailQueue.on("waiting", (job) => {
      logger.info(`Email job ${job.id} is waiting`);
    });

    logger.info("✓ Email queue initialized successfully");
  } catch (error) {
    logger.error("✗ Failed to initialize email queue:", error.message);
    emailQueue = null;
  }
}

export default emailQueue;
