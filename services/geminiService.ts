import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  lastMessage: string
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable.";
  }

  try {
    const model = ai.models.getGenerativeModel ? 
       // Fallback for older SDK versions if type checking fails (though we use @google/genai which is new)
       // The prompt specified strict new API usage:
       null : null; 

    // Using the correct pattern from the prompt instructions for Chat
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash-latest',
      config: {
        systemInstruction: "You are the AI Assistant for a Portfolio App. You represent the developer. Answer questions about their skills (React, TypeScript, Node), projects, and professional background. Be concise, professional, yet friendly. If asked about contact info, refer them to the social buttons on the Home screen.",
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: lastMessage });
    return result.text || "I'm not sure how to respond to that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the AI right now.";
  }
};
