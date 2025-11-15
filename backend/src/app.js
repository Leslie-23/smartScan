import express from "express";
import cors from "cors";
import uploadRoutes from "./routes/upload.route.js";
import summarizeRoutes from "./routes/summarize.route.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", uploadRoutes);
app.use("/api", summarizeRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "SmartScan API is running" });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Global error handler:", error);
  res.status(500).json({
    success: false,
    error:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : error.message,
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

export default app;
