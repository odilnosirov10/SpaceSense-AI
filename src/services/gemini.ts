import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Message {
  role: "user" | "model";
  text: string;
}

export async function analyzeRoomImage(base64Image: string, mimeType: string): Promise<string> {
  const imagePart = {
    inlineData: {
      mimeType,
      data: base64Image,
    },
  };
  
  const textPart = {
    text: `Analyze this room photo. Provide a detailed assessment of the organization and clutter levels. 
    Then, give 5 actionable, specific suggestions for decluttering and organizing this specific space. 
    Format the response in Markdown with clear headings.`,
  };

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: { parts: [imagePart, textPart] },
  });

  return response.text || "No analysis generated.";
}

export async function getChatResponse(history: Message[], userInput: string, base64Image?: string, mimeType?: string): Promise<string> {
  const contents: any[] = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  const userParts: any[] = [{ text: userInput }];
  
  if (base64Image && mimeType) {
    userParts.push({
      inlineData: {
        mimeType,
        data: base64Image,
      }
    });
  }

  contents.push({
    role: "user",
    parts: userParts
  });

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite-preview",
    contents,
    config: {
      systemInstruction: "You are an expert interior organizer and decluttering specialist. You help users organize their rooms based on photos they provide. Be encouraging, practical, and specific.",
    }
  });

  return response.text || "I'm sorry, I couldn't generate a response.";
}
