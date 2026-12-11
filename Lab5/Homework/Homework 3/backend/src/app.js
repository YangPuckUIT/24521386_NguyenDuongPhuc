import express from "express";
import cors from "cors";
import chatRouter from "./routes/chat.js";

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: (process.env.CLIENT_ORIGIN || "http://localhost:5173")
      .split(",")
      .map((origin) => origin.trim()),

    methods: ["GET", "POST", "OPTIONS"],

    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: false, limit: "16kb" }));

app.get("/", (req, res) => {
  res.json({
    message: "Homework 3 Chat API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/api/v2/chat", chatRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
  });
});

app.use((error, req, res, next) => {
  console.error(error.message);

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      error: "Request too large",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      error: error.message,
    });
  }

  res.status(500).json({
    error: "Internal server error",
  });
});

export default app;
