import { GoogleGenAI } from "@google/genai";

// We use the Google GenAI SDK to generate clay-style illustration prompts.
// The API Key is obtained from process.env.API_KEY as per guidelines.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateClayPrompt = async (storyConcept: string): Promise<string> => {
  try {
    const systemInstruction = `
      You are an expert Art Director for a "Claymorphism" style website.
      Your task is to take a user's story concept and convert it into a detailed
      AI Image Generation Prompt (like for Midjourney or Dall-E 3) that creates
      a clay-style illustration.

      Art Direction Guidelines:
      - Style: Stop-motion clay animation style, soft rounded clay shapes, matte texture.
      - Lighting: Warm, cinematic, golden hour, soft shadows, cozy atmosphere.
      - Colors: Starbucks-inspired palette (Forest Green #2d5a42, Warm Cream #f7f4e9, Brown #8c6b5d).
      - Vibe: Healing, nostalgic, intimate, storybook.
      
      Output ONLY the prompt text. Keep it under 50 words.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User concept: "${storyConcept}". Generate a clay illustration prompt for this.`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "Could not generate prompt.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, the clay kiln is cooling down (API Error). Please try again.";
  }
};