import dns from "node:dns";
import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";
import connectDatabase from "./config/database.js";

const startServer = async () => {
  try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Health: http://localhost:${env.PORT}/api/v1/health`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received. Shutting down...`);

      server.close(async () => {
        try {
          await mongoose.disconnect();
          console.log("MongoDB disconnected");
          process.exit(0);
        } catch (error) {
          console.error("Shutdown error:", error.message);
          process.exit(1);
        }
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();