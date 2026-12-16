import express from "express";
import { config } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { requestId } from "./middleware/request-id.js";
import { requestLogger } from "./middleware/request-logger.js";
import { requireJson } from "./middleware/require-json.js";
import { createUsersRouter } from "./routes/users.routes.js";

// Receives dependencies from the container.
// Does NOT create dependencies or call listen().
export function createApp({ usersController }) {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", "loopback");

  // 1. Application-level middleware
  app.use(requestId);

  if (!config.isTest) {
    app.use(requestLogger);
  }

  // Must be before routes and JSON parsing.
  app.use(requireJson);
  app.use(express.json({ limit: config.bodyLimit }));

  // 2. Routes
  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      uptimeSec: Math.round(process.uptime()),
    });
  });

  app.use("/api/v1/users", createUsersRouter(usersController));

  // 3. Fallbacks (must be last)
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
