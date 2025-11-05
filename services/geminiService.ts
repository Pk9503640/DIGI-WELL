import { GoogleGenAI, Type } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION, WELLNESS_TIPS_PROMPT, DAILY_FOCUS_PROMPT } from '../constants';
import { Resource } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCoachingMessage(
  userPrompt: string, 
  habitHistory: string,
  isThinkingMode: boolean
): Promise<string> {
  try {
    const fullPrompt = `Based on these recent habits: ${habitHistory}\n\n A user is asking: "${userPrompt}"\n\nProvide a helpful and encouraging response.`;
    
    const modelName = isThinkingMode ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    const config: { systemInstruction: string; thinkingConfig?: { thinkingBudget: number } } = {
      systemInstruction: AI_SYSTEM_INSTRUCTION,
    };

    if (isThinkingMode) {
      config.thinkingConfig = { thinkingBudget: 32768 };
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: fullPrompt,
      config: config
    });

    return response.text;
  } catch (error) {
    console.error("Error getting coaching message:", error);
    return "I'm having a little trouble connecting right now. Please try again later.";
  }
}

export async function generateWellnessTips(): Promise<Resource[]> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: WELLNESS_TIPS_PROMPT,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tips: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: {
                                        type: Type.STRING,
                                        description: 'The title of the wellness tip.'
                                    },
                                    content: {
                                        type: Type.STRING,
                                        description: 'The content of the wellness tip.'
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });

        const jsonResponse = JSON.parse(response.text);
        return jsonResponse.tips as Resource[];

    } catch (error) {
        console.error("Error generating wellness tips:", error);
        return [
            { title: "Network Error", content: "Could not fetch tips from the AI. Please check your connection." },
            { title: "Default Tip: Mindful Moments", content: "Take a few deep breaths throughout the day. This simple act can help you reset and reduce stress." },
            { title: "Default Tip: Hydrate", content: "Don't forget to drink water! Staying hydrated is crucial for both physical and mental well-being." },
        ];
    }
}

export async function generateDailyFocus(activitySummary: string): Promise<string> {
    try {
        const fullPrompt = `${DAILY_FOCUS_PROMPT}\n\nHere is a summary of the user's recent activity:\n${activitySummary}`;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
            config: {
                systemInstruction: AI_SYSTEM_INSTRUCTION,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error generating daily focus:", error);
        return "Today's Focus: Be present and mindful in your activities.";
    }
}
