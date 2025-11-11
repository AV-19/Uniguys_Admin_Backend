// src/server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./db.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import notificationRoutes from "./routes/notification.routes.js"; 
import userActivityRoutes from "./routes/userActivity.routes.js";
import messageRequestRoutes from "./routes/messageRequest.routes.js";
import reportRoutes from "./routes/report.routes.js";
// (optional) import { errorHandler } from "./middlewares/error.js";

const app = express();

// ---- CORS ----
const allowed = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      const hostname = origin ? new URL(origin).hostname : "";
      if (
        allowed.includes(origin) ||
        hostname === "localhost" ||
        hostname === "127.0.0.1"
      ) return cb(null, true);
      return cb(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// ---- Health ----
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, env: process.env.NODE_ENV })
);

// ---- Routes ----
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/useractivities", userActivityRoutes);
app.use("/api/messagerequests", messageRequestRoutes);
app.use("/api/reports", reportRoutes);

// ---- 404 ----
app.use((req, res) =>
  res.status(404).json({ error: "Not Found", path: req.originalUrl })
);

// (optional) global error handler
// app.use(errorHandler);

// ---- Start ----
const port = process.env.PORT || 8000;
connectDB().then(() => {
  app.listen(port, "0.0.0.0", () =>
    console.log(`🚀 Server running at http://localhost:${port}`)
  );
});
