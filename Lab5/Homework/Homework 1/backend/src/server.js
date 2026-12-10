import app from "./app.js";
import { env } from "./config/env.js";
import { Reel } from "./models/Reel.js";
import { AppealSignature } from "./models/AppealSignature.js";

import { connectDatabase, disconnectDatabase } from "./config/database.js";

async function startServer() {
  try {
    await connectDatabase();
    await Promise.all([Reel.init(), AppealSignature.init()]);

    const server = app.listen(env.port, () => {
      console.log(`Server running at http://localhost:${env.port}`);
    });

    let shuttingDown = false;

    async function shutdown(signal) {
      if (shuttingDown) return;

      shuttingDown = true;
      console.log(`Received ${signal}. Shutting down...`);

      server.close(async () => {
        try {
          await disconnectDatabase();
          process.exit(0);
        } catch (error) {
          console.error("Shutdown failed:", error.message);
          process.exit(1);
        }
      });
    }

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
