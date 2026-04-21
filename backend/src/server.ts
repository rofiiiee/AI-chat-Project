import "dotenv/config";
import express from "express";
import cors from "cors";

import aiRoutes from "./routes/ai.routes.js";

/**
 * Initialize Express application
 */
const app = express();

/**
 * Define server port
 */
const PORT = process.env.PORT || 5000;

/**
 * Middlewares setup
 */
app.use(cors());
app.use(express.json());

/**
 * API routes registration
 * All AI-related endpoints are prefixed with /api
 */
app.use("/api", aiRoutes);

/**
 * Start server and listen for incoming requests
 */
app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`);
});