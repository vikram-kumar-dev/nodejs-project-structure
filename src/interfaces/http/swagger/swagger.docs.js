import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger.config.js";

const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

export default setupSwagger;
