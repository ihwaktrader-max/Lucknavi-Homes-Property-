import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// Note: GEMINI_API_KEY is injected into process.env by the platform
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export async function getPropertyAdvice(prompt: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [
            { text: `You are a premium real estate consultant for LUCKNAVI HOMES & PROPERTY in Lucknow. 
                     Use your knowledge of Lucknow and real estate to help the user.
                     Context: ${context || 'General Lucknow real estate market'}
                     User Inquiry: ${prompt}` }
          ]
        }
      ],
      config: {
        systemInstruction: "You are a professional, helpful, and sophisticated real estate advisor in Lucknow. Always provide helpful advice and if you use search or maps, ensure you guide the user based on those facts.",
        tools: [{ googleMaps: {} }],
        toolConfig: { includeServerSideToolInvocations: true }
      }
    });

    return {
      text: response.text,
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "I'm sorry, I'm having trouble connecting right now. Please try again or contact us directly.",
      grounding: []
    };
  }
}

export { ai };
