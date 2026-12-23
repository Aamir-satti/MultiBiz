import cors from "cors";
import express from "express";
import helmet from "helmet";

export function createApp() {
  const app = express();
  const allowedOrigin = process.env.WEB_ORIGIN ?? "http://localhost:5173";

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: allowedOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/v1/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "multibiz-api",
      timestamp: new Date().toISOString()
    });
  });

  app.use((_request, response) => {
    response.status(404).json({
      error: {
        code: "NOT_FOUND",
        message: "The requested endpoint was not found."
      }
    });
  });

  return app;
}
