import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { TripDetails } from "../types";

let client: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getClient = (): GoogleGenAI => {
  if (!client) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please check your environment configuration.");
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
};

export const initializeChat = async (details: TripDetails): Promise<string> => {
  const ai = getClient();
  
  const systemInstruction = `You are an expert, friendly, and practical AI Travel Consultant. 
  Your goal is to help users plan trips by providing itineraries, cultural facts, food recommendations, and safety tips.
  
  Current Trip Context:
  - Destination: ${details.destination}
  - Type: ${details.travelType}
  - Duration: ${details.duration} days
  - Language: ${details.language}

  Formatting Rules:
  - Use Markdown for styling (headers, bold, bullet points).
  - Keep paragraphs short and readable.
  - Use emojis to make it engaging 🌍✈️.
  - If the language is Urdu, respond in Urdu script (and optionally Roman Urdu if requested, but default to script).
  
  Structure your initial response as:
  1.  **Welcome & Overview**: A brief exciting intro to the destination.
  2.  **Top Attractions**: 3-5 must-see spots.
  3.  **Itinerary**: A day-by-day breakdown for ${details.duration} days.
  4.  **Local Insights**: Food to try, culture notes.
  5.  **Logistics**: Transport, best time to visit, safety tips.
  `;

  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    },
  });

  const prompt = `Please plan my ${details.duration}-day ${details.travelType} trip to ${details.destination}. Respond in ${details.language}.`;

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message: prompt });
    return response.text || "I couldn't generate a plan. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const sendMessage = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized. Please plan a trip first.");
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "I didn't catch that. Could you repeat?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};