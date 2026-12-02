import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import helmet from "helmet";
import { config } from "./config.js";
import { createContentJobSchema } from "./domain/content.js";
import { publishRequestSchema, publishToShopee } from "./publishing/shopee-publisher.js";

export const app = express();

app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Request-ID", randomUUID());
  res.setHeader("Cache-Control", "no-store");
  next();
});
app.use(helmet());
app.use(cors({
  origin: new URL(config.APP_URL).origin,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-Request-ID"],
  credentials: false,
  maxAge: 600,
}));
app.use(express.json({ limit: "256kb", strict: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "vyro-api", mode: config.NODE_ENV });
});

// Liveness confirms that the HTTP process responds. Readiness stays closed until
// persistent services are provisioned and actively checked; env vars are not proof.
app.get("/health/ready", (_req, res) => {
  const checks = {
    database: "not_configured",
    queue: "not_configured",
    objectStorage: "not_configured",
    authentication: "not_configured",
  } as const;

  return res.status(503).json({
    status: "not_ready",
    ready: false,
    service: "vyro-api",
    checks,
    reason: "Production dependencies have not been provisioned and verified.",
  });
});

app.get("/api/v1/status", (_req, res) => {
  res.status(200).json({
    service: "vyro-api",
    version: "0.3.0",
    dailyVideoTarget: 15,
    timezone: "Asia/Jakarta",
    contentValidation: "enabled",
    persistence: "not-configured",
    queue: "not-configured",
    shopeePublishing: "disabled",
  });
});

app.post("/api/v1/content/validate", (req, res) => {
  const parsed = createContentJobSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Content payload is invalid.",
      issues: parsed.error.issues.map(({ code, message, path }) => ({ code, message, path })),
    });
  }

  return res.status(200).json({
    valid: true,
    persisted: false,
    message: "Payload valid. Persistence is not enabled in this release.",
    data: parsed.data,
  });
});

app.post("/api/v1/publishing/shopee", async (req, res) => {
  const parsed = publishRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Publishing request is invalid.",
      issues: parsed.error.issues.map(({ code, message, path }) => ({ code, message, path })),
    });
  }

  const result = await publishToShopee(parsed.data);
  return res.status(423).json(result);
});

app.use((_req, res) => {
  res.status(404).json({ error: "NOT_FOUND", message: "Route not found." });
});

const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  const candidate = error as { type?: string; status?: number };
  const status = candidate?.type === "entity.too.large"
    ? 413
    : candidate?.type === "entity.parse.failed"
      ? 400
      : 500;

  res.status(status).json({
    error: status === 413 ? "PAYLOAD_TOO_LARGE" : status === 400 ? "INVALID_JSON" : "INTERNAL_ERROR",
    message: status === 500 ? "An unexpected server error occurred." : "Request body could not be accepted.",
  });
};

app.use(errorHandler);
