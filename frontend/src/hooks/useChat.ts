import { useState, useCallback } from "react";
import { Message, Mode, ConversationState } from "@/types/chat";
import { generateAI } from "@/services/api";

const createEmptyConversation = () => ({
  messages: [] as Message[],
  systemPrompt: "",
  isLoading: false,
});

const initialState: ConversationState = {
  chat: createEmptyConversation(),
  text: createEmptyConversation(),
  image: createEmptyConversation(),
  file: createEmptyConversation(),
};

function makeId() {
  return crypto.randomUUID();
}

export function useChat() {
  const [state, setState] = useState<ConversationState>(initialState);
  const [activeMode, setActiveMode] = useState<Mode>("chat");

  const conversation = state[activeMode];

  const setSystemPrompt = useCallback((prompt: string) => {
    setState((prev) => ({
      ...prev,
      [activeMode]: { ...prev[activeMode], systemPrompt: prompt },
    }));
  }, [activeMode]);

  const sendMessage = useCallback(async (content: string, imageUrl?: string, fileName?: string) => {
    const userMsg: Message = {
      id: makeId(),
      role: "user",
      content,
      timestamp: new Date(),
      imageUrl,
      fileName,
    };

    setState((prev) => ({
      ...prev,
      [activeMode]: {
        ...prev[activeMode],
        messages: [...prev[activeMode].messages, userMsg],
        isLoading: true,
      },
    }));

    try {
      let input: string | Record<string, unknown>[];

      if (activeMode === "text") {
        // Text mode: plain string input
        input = content;
      } else if (activeMode === "chat") {
        // Chat mode: send full conversation history as multimodal array
        const currentMessages = state[activeMode].messages;
        input = [...currentMessages, userMsg].map((m) => ({
          role: m.role,
          content: [{ type: "input_text", text: m.content }],
        }));
      } else if (activeMode === "image") {
        // Image mode: text + image in a multimodal message
        const contentParts: Record<string, unknown>[] = [
          { type: "input_text", text: content },
        ];
        if (imageUrl) {
          contentParts.push({ type: "input_image", image_url: imageUrl });
        }
        input = [{ role: "user", content: contentParts }];
      } else {
        // File mode: text + file reference in a multimodal message
        const contentParts: Record<string, unknown>[] = [
          { type: "input_text", text: content },
        ];
        if (fileName) {
          contentParts.push({ type: "input_file", file_url: fileName });
        }
        input = [{ role: "user", content: contentParts }];
      }

      const res = await generateAI(input);
      const reply = res.data;

      const assistantMsg: Message = {
        id: makeId(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };
      setState((prev) => ({
        ...prev,
        [activeMode]: {
          ...prev[activeMode],
          messages: [...prev[activeMode].messages, assistantMsg],
          isLoading: false,
        },
      }));
    } catch {
      const errorMsg: Message = {
        id: makeId(),
        role: "assistant",
        content: "Sorry, something went wrong. Please check your API connection.",
        timestamp: new Date(),
      };
      setState((prev) => ({
        ...prev,
        [activeMode]: {
          ...prev[activeMode],
          messages: [...prev[activeMode].messages, errorMsg],
          isLoading: false,
        },
      }));
    }
  }, [activeMode, state]);

  const clearChat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      [activeMode]: createEmptyConversation(),
    }));
  }, [activeMode]);

  const exportChat = useCallback(() => {
    const data = JSON.stringify(conversation.messages, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-${activeMode}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [conversation.messages, activeMode]);

  return {
    state,
    activeMode,
    setActiveMode,
    conversation,
    setSystemPrompt,
    sendMessage,
    clearChat,
    exportChat,
  };
}
