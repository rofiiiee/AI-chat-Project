/**
 * AI request handler
 * Validates input data and forwards it to the AI service layer
 */

import { generateRequestSchema } from "../validations/ai.schema.js";
import { processPromptService } from "../services/ai.service.js";

export const handleGenerate = async (req, res) => {
  try {
    // Validate incoming request body using schema
    const payload = generateRequestSchema.parse(req.body);

    // Call service layer to process AI prompt
    const result = await processPromptService(payload);

    // Return successful response
    return res.status(200).json(result);
  } catch (err) {
    // Handle validation errors (Zod)
    if (err?.name === "ZodError") {
      return res.status(400).json({
        message: "Invalid request data",
        details: err.errors,
      });
    }

    // Log unexpected errors for debugging
    console.error("handleGenerate error:", err);

    // Generic server error response
    return res.status(500).json({
      message: "Something went wrong while processing the request",
    });
  }
};