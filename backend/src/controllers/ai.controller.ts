import { Request, Response } from "express";
import { generateRequestSchema } from "../validations/ai.schema.js";
import { processPromptService } from "../services/ai.service.js";

/**
 * Handles AI generation requests
 * Validates incoming payload and forwards it to the AI service layer
 */
export const handleGenerate = async (req: Request, res: Response): Promise<void> => {
  try {
    // Extract and validate request body against schema
    const payload = generateRequestSchema.parse(req.body);

    // Execute AI processing logic through service layer
    const response = await processPromptService(payload);

    // Send successful response back to client
    res.status(200).json(response);
  } catch (err: unknown) {
    // Handle validation errors from Zod
    if (err instanceof Error && err.name === "ZodError") {
      const zodError = err as any;

      res.status(400).json({
        message: "Request validation failed",
        issues: zodError.errors,
      });
      return;
    }

    // Log unexpected server errors for debugging
    console.error("handleGenerate error:", err);

    // Generic error response
    res.status(500).json({
      message: "Internal server error while processing AI request",
    });
  }
};