import express from "express";
import type { ErrorRequestHandler } from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

import postRoutes from "./routes/posts.js";
import authRoutes from "./routes/auth.js";
import mediaRoutes from "./routes/media.js";

export const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "100kb" }));

app.get("/", (_req, res) => {
  res.json({
    message: "Lab 6 Evidence API is running",
  });
});

app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "unavailable",
    database: connected ? "connected" : "disconnected",
  });
});

app.use("/api/v2/posts", postRoutes);
app.use("/api/v2/auth", authRoutes);
app.use("/api/v2/media", mediaRoutes);

app.use((_req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);

  res.status(500).json({
    error: "Internal server error",
  });
};

app.use(errorHandler);
