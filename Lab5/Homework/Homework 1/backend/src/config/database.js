import mongoose from "mongoose";
import { env } from "./env.js";
import dns from "node:dns";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

export async function connectDatabase() {
  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  console.log("MongoDB disconnected");
}
