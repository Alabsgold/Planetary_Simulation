"use server";

import { GoogleGenAI } from "@google/genai";
import { CELESTIAL_BODIES } from "@/lib/planets";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function askAstronomyAI(question: string, contextId?: string | null) {
  try {
    let contextStr = "No specific planet selected.";
    if (contextId) {
      const planet = CELESTIAL_BODIES.find((p) => p.id === contextId);
      if (planet) {
        contextStr = `Current context: The user is currently looking at or asking about ${planet.name} (${planet.type}).`;
      }
    }

    const systemInstruction = `You are a helpful, enthusiastic AI Astronomy Assistant in a Cosmic Exploration Guide application.
Your goal is to answer questions about the universe, planets, stars, and space exploration.
Be scientifically accurate, engaging, and educational. Keep responses relatively concise and easy to read.
${contextStr}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: question,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return { response: response.text };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { error: "I'm sorry, I couldn't connect to the AI model. Please check the API key configuration." };
  }
}
