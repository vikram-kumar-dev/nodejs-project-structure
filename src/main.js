import server from "./server.js";
import { connectDB } from "./infrastructure/database/sequelize.js";
import logger from "./infrastructure/monitoring/logger/logger.js";
import config from "./config/env.js";

// Start email worker
import "./infrastructure/queue/workers/email.worker.js";

let main;
connectDB()
  .then(() => {
    main = server.listen(config.PORT, () => {
      logger.info(
        `Server is running on ${config.APP_HOST} & port ${config.PORT} in ${config.NODE_ENV} mode`,
      );
    });
  })
  .catch((error) => {
    logger.error("Failed to connect to the database: %o", error);
    process.exit(1);
  });

export default main;
