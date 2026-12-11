import "dotenv/config";

import mongoose from "mongoose";

import app from "./app.js";

import { connectDatabase } from "./config/database.js";

import { initializeFirebase } from "./config/firebase.js";

import { initializePusher } from "./config/pusher.js";

import { Message } from "./models/Message.js";

import {
  startChangeStream,
  stopChangeStream,
} from "./services/changeStream.js";

const PORT = process.env.PORT || 5001;

async function startServer() {
  const requiredVariables = [
    "MONGODB_URI",
    "PUSHER_APP_ID",
    "PUSHER_KEY",
    "PUSHER_SECRET",
    "PUSHER_CLUSTER",
  ];

  for (const variable of requiredVariables) {
    if (!process.env[variable]) {
      throw new Error(`Missing environment variable: ${variable}`);
    }
  }

  await connectDatabase();

  initializeFirebase();
  initializePusher();

  await Message.init();

  startChangeStream();

  const server = app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

  async function shutdown() {
    console.log("Shutting down server...");

    server.close();

    await stopChangeStream();
    await mongoose.disconnect();

    process.exit(0);
  }

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

startServer().catch((error) => {
  console.error("Startup failed:", error.message);
  process.exit(1);
});
