
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        tools: [{ googleSearch: {} }]
      },
    });
  }

  async sendMessage(message: string): Promise<GenerateContentResponse> {
    try {
      const result = await this.chat.sendMessage({ message });
      return result;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}
