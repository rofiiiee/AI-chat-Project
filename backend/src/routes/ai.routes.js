import { Router } from "express";
import { handleGenerate } from "../controllers/ai.controller.js";
const router = Router();
// Endpoint that the frontend will call
router.post("/generate", handleGenerate);
export default router;
