import OpenAI from "openai";
import axios from "axios";
import { PDFParse } from "pdf-parse";
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
export const processPromptService = async (payload) => {
    let messages = [];
    // 1. Handle standard text generation (String input)
    if (typeof payload.input === "string") {
        messages.push({ role: "user", content: payload.input });
    }
    // 2. Handle Multimodal Arrays (Images & Files)
    else if (Array.isArray(payload.input)) {
        for (const message of payload.input) {
            let formattedContent = [];
            for (const item of message.content) {
                if (item.type === "input_text") {
                    formattedContent.push({ type: "text", text: item.text });
                }
                else if (item.type === "input_image") {
                    formattedContent.push({
                        type: "image_url",
                        image_url: { url: item.image_url },
                    });
                }
                else if (item.type === "input_file") {
                    // Download and extract PDF text from the URL
                    const response = await axios.get(item.file_url, {
                        responseType: "arraybuffer",
                    });
                    const pdf = new PDFParse({ data: new Uint8Array(response.data) });
                    const pdfData = await pdf.getText();
                    formattedContent.push({
                        type: "text",
                        text: `[Extracted Document Content]:\n${pdfData.text}`,
                    });
                }
            }
            messages.push({ role: message.role, content: formattedContent });
        }
    }
    // Ensure an appropriate model is used (fallback to gpt-4o-mini if gpt-5-mini is passed)
    const actualModel = payload.model.includes("gpt-4o-mini")
        ? "gpt-4o-mini"
        : payload.model;
    const response = await openai.chat.completions.create({
        model: actualModel,
        messages: messages,
    });
    return {
        success: true,
        data: response.choices[0]?.message?.content ?? "",
        conversation: payload.conversation,
    };
};
//# sourceMappingURL=ai.service.js.map