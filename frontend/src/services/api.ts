const API_BASE = "http://localhost:5000";

/** Response shape returned by the backend's /api/generate endpoint */
export interface GenerateResponse {
  success: boolean;
  data: string;
  conversation?: string;
}

/**
 * Send an AI generation request to the local backend.
 *
 * @param input  - Either a plain string (text mode) or a multimodal message
 *                 array (chat / image / file modes).
 * @param model  - The model identifier to pass to the backend.
 * @param conversation - Optional conversation ID for multi-turn context.
 */
export async function generateAI(
  input: string | Record<string, unknown>[],
  model: string = "gpt-4o-mini",
  conversation?: string,
): Promise<GenerateResponse> {
  const body: Record<string, unknown> = { model, input };
  if (conversation) body.conversation = conversation;

  const res = await fetch(`${API_BASE}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  console.log("API response status:", res.status);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

// Demo mode: simulate responses when no backend is connected
export async function demoResponse(prompt: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 1200));
  return `This is a **demo response** to your message.\n\nYou said: *"${prompt}"*\n\nTo connect a real backend, set \`VITE_API_BASE_URL\` in your \`.env\` file.\n\n\`\`\`json\n{\n  "status": "demo",\n  "connected": false\n}\n\`\`\``;
}
