import express from "express";
import cors from "cors";
import helmet from "helmet";
import reelRoutes from "./routes/reelRoutes.js";

import { env } from "./config/env.js";
import healthRoutes from "./routes/healthRoutes.js";

import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.clientOrigin
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
    methods: ["GET", "POST", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Telemetry Reels API",
    version: "2.0.0",
    status: "running",
  });
});

app.use("/api/health", healthRoutes);
app.use("/api/v2/reels", reelRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
