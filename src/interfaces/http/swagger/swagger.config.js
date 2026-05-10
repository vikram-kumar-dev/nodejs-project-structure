import swaggerJSDoc from "swagger-jsdoc";
import config from "../../../config/env.js";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: config.SWAGGER_TITLE,
      version: config.SWAGGER_VERSION,
      description: config.SWAGGER_DESCRIPTION,
    },
    servers: [
      {
        url: config.SWAGGER_HOST + config.SWAGGER_BASE_PATH,
      },
    ],
  },
  apis: ["./src/interfaces/http/routes/*.js", "./src/app/controllers/*.js"],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;
