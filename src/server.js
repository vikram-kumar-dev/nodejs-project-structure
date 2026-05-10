import express from "express";
import cors from "cors";
import config from "./config/env.js";
import authRoute from "./interfaces/http/routes/auth.routes.js";
import helmet from "helmet";
import setupSwagger from "./interfaces/http/swagger/swagger.docs.js";

const server = express();

server.use(express.json({ extended: true, limit: "10kb" }));
server.use(express.urlencoded({ extended: true, limit: "10kb" }));
server.use(express.static("public"));
server.use(helmet());

server.use(
  cors({
    origin: config.CORS_ORIGIN,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

server.use("/api/v1/auth/", authRoute);

// health check endpoint
server.get("/api/v1/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

setupSwagger(server);

export default server;
