
import { GoogleGenerativeAI } from "@google/generative-ai";

// Access your API key (should be in env var in production, but using direct for now as requested)
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 

const genAI = new GoogleGenerativeAI(API_KEY);

// Fallback to 'gemini-1.5-flash' which is the current standard
export const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  generationConfig: { responseMimeType: "application/json" }
});

export const listModels = async () => {
  try {
     const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
     const data = await response.json();
     console.log("Available Models:", data);
     return data;
  } catch (e) {
     console.error("Failed to list models", e);
  }
}

export const generateInsights = async (userProfile: any, dailyLog: any) => {
  console.log("Generating insights with gemini-2.5-flash...");
  const prompt = `
    You are an Ayurvedic expert. Analyze the following user profile and daily log to provide health insights.
    
    User Profile:
    - Prakriti: ${JSON.stringify(userProfile.prakriti)}
    - Bio: ${userProfile.age}yo, ${userProfile.gender}, ${userProfile.lifestyle || 'Unknown'} lifestyle.
    
    Daily Log:
    - Date: ${dailyLog.date}
    - Energy: ${dailyLog.energyLevel}/10
    - Sleep: ${dailyLog.sleepHours}h (${dailyLog.sleepQuality})
    - Routine: ${dailyLog.routine}
    - Food: ${dailyLog.food}
    ${dailyLog.biologicalContext ? `- Biological: ${JSON.stringify(dailyLog.biologicalContext)}` : ''}
    
    Output JSON format ONLY:
    {
      "balance": { "vata": number (offset from 0, e.g. +10 or -5), "pitta": number, "kapha": number },
      "recommendations": ["string", "string", "string"] (max 3 specific actionable tips)
    }
    Don't use markdown code blocks. Just the JSON string.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean up if markdown backticks are included
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini API Error details:", error);
    // Fallback
    return {
      balance: { vata: 0, pitta: 0, kapha: 0 },
      recommendations: ["Error connecting to AI service. Please check your API key and network connection."]
    };
  }
};
