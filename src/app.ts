import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import sweetRoutes from "./routes/sweet.routes";
import { authenticate } from "./middleware/auth.middleware";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

/* ======================
   MIDDLEWARE
====================== */

// ✅ Allow frontend to talk to backend
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// Read JSON body
app.use(express.json());

/* ======================
   ROUTES
====================== */

// Auth routes
app.use("/api/auth", authRoutes);

// Sweet routes
app.use("/api/sweets", sweetRoutes);

// Health check
app.get("/", (_req, res) => {
  res.send("Sweet Shop Backend is running 🚀");
});

// Protected test route (optional but good)
app.get("/protected", authenticate, (req, res) => {
  res.json({
    message: "Protected route working ✅",
    user: (req as any).user,
  });
});

/* ======================
   GLOBAL ERROR HANDLER
====================== */
app.use(errorHandler);

export default app;
