
import { GoogleGenAI, Type } from "@google/genai";
import { UserStats, DietPlan } from "../types";

export const generateDietPlan = async (stats: UserStats): Promise<DietPlan> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please ensure your environment is configured correctly.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `Act as a professional clinical nutritionist and data scientist. Analyze the following user profile and generate a precise diet plan based on nutritional science and data analytics:
    Age: ${stats.age}
    Gender: ${stats.gender}
    Weight: ${stats.weight}kg
    Height: ${stats.height}cm
    Activity Level: ${stats.activityLevel}
    Health Conditions/Allergies: ${stats.healthConditions.length > 0 ? stats.healthConditions.join(', ') : 'None'}
    Goal: ${stats.goal}
    
    Calculate the BMR and TDEE using the Mifflin-St Jeor Equation. Provide a structured plan in JSON format.
    Ensure the recommended foods strictly avoid any allergens or negative interactions with the health conditions listed: ${stats.healthConditions.join(', ')}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dailyCalories: { type: Type.NUMBER },
            macros: {
              type: Type.OBJECT,
              properties: {
                protein: { type: Type.NUMBER, description: "grams of protein" },
                carbs: { type: Type.NUMBER, description: "grams of carbs" },
                fats: { type: Type.NUMBER, description: "grams of fats" }
              },
              required: ["protein", "carbs", "fats"]
            },
            meals: {
              type: Type.OBJECT,
              properties: {
                breakfast: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    calories: { type: Type.NUMBER }
                  },
                  required: ["name", "items", "calories"]
                },
                lunch: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    calories: { type: Type.NUMBER }
                  },
                  required: ["name", "items", "calories"]
                },
                dinner: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    calories: { type: Type.NUMBER }
                  },
                  required: ["name", "items", "calories"]
                },
                snacks: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    calories: { type: Type.NUMBER }
                  },
                  required: ["name", "items", "calories"]
                }
              },
              required: ["breakfast", "lunch", "dinner", "snacks"]
            },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            analyticalSummary: { type: Type.STRING, description: "A brief explanation of how data analytics derived this plan." }
          },
          required: ["dailyCalories", "macros", "meals", "recommendations", "analyticalSummary"]
        }
      }
    });

    if (!response.text) {
      throw new Error("The model failed to produce a valid response text.");
    }

    return JSON.parse(response.text.trim()) as DietPlan;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "An error occurred while generating your diet plan.");
  }
};
