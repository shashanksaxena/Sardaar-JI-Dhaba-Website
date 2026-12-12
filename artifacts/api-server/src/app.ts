import express, { type Express } from "express";
import { timingSafeEqual } from "node:crypto";
import cors from "cors";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import router from "./routes";
import adminRouter from "./routes/admin";
import analyticsRouter from "./routes/analytics";
import blogRouter from "./routes/blogs";
import { logger } from "./lib/logger";

const app: Express = express();
const frontendOrigin = process.env.FRONTEND_ORIGIN?.trim();
const apiProxyToken = process.env.API_PROXY_TOKEN;

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use("/api", (req, res, next) => {
  if (!apiProxyToken) {
    logger.error("API_PROXY_TOKEN is not configured.");
    res.status(503).json({ message: "API proxy authentication is not configured." });
    return;
  }

  const suppliedToken = Buffer.from(req.get("X-API-Proxy-Token") ?? "");
  const expectedToken = Buffer.from(apiProxyToken);
  if (
    suppliedToken.length !== expectedToken.length ||
    !timingSafeEqual(suppliedToken, expectedToken)
  ) {
    res.status(403).json({ message: "Request is not authorized." });
    return;
  }

  next();
});
app.use(cors({
  origin: frontendOrigin || false,
  credentials: true,
}));
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.get("/healthz", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});
app.use("/api/admin/blogs", express.json({ limit: "220kb" }));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

app.use("/api", router);
app.use("/api", adminRouter);
app.use("/api", analyticsRouter);
app.use("/api", blogRouter);

export default app;
