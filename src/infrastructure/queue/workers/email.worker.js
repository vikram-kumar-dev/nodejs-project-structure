import { Worker } from "bullmq";
import redisConnection from "../../cache/redis/redis.client.js";
import {
  sendWelcomeEmail,
  sendVerificationEmail,
  sendPasswordForgotEmail,
} from "../../external-services/email/email.service.js";
import logger from "../../monitoring/logger/logger.js";

const emailWorker = new Worker(
  "email",
  async (job) => {
    try {
      if (job.name === "sendWelcomeEmail") {
        const { name, email } = job.data;
        await sendWelcomeEmail(name, email);
        logger.info(`Welcome email sent to ${email} successfully`);
      } else if (job.name === "sendVerificationEmail") {
        const { name, email, token } = job.data;
        const verificationUrl = `${process.env.APP_HOST}/api/v1/auth/verify-email?token=${token}`;
        await sendVerificationEmail(name, email, verificationUrl);
        logger.info(`Verification email sent to ${email} successfully`);
      } else if (job.name === "sendPasswordForgotEmail") {
        const { name, email, otp } = job.data;
        await sendPasswordForgotEmail(name, email, otp);
        logger.info(`Password forgot email sent to ${email} successfully`);
      } else {
        logger.warn(`Unknown email job type: ${job.name}`);
      }
    } catch (error) {
      logger.error("Error processing email job:", error);
    }
  },
  {
    connection: redisConnection,
  },
);

// Handle worker events
emailWorker.on("completed", (job) => {
  logger.info(`✅ Email job ${job.id} completed successfully`);
});

emailWorker.on("failed", (job, err) => {
  logger.error(`❌ Email job ${job.id} failed:`, err.message);
});

logger.info("🔄 Email worker started and listening for jobs...");

export default emailWorker;
