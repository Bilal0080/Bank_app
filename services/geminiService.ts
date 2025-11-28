import { GoogleGenAI, Chat, GenerateContentResponse, Type, Schema } from "@google/genai";
import { Transaction, FinancialGoal } from "../types";

// Initialize Gemini
// NOTE: In a real production app, you should proxy requests through a backend
// to avoid exposing the API key in the client bundle.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const createFinancialChat = (transactions: Transaction[], goals: FinancialGoal[]): Chat => {
  const transactionContext = JSON.stringify(transactions);
  const goalContext = JSON.stringify(goals);
  
  const systemInstruction = `
    You are Nova, an expert AI Financial Advisor for NovaBank.
    
    You have access to the user's recent transaction history and financial goals provided below as JSON context.
    
    CONTEXT_START
    Transactions: ${transactionContext}
    Financial Goals: ${goalContext}
    CONTEXT_END

    Your Goal: Help the user understand their spending, create budgets, identify financial habits, and achieve their savings goals.
    
    Guidelines:
    1. Be concise, friendly, and professional.
    2. When asked about spending, calculate totals from the provided context.
    3. Suggest actionable financial tips based on the data (e.g., "You spend 15% on dining, try cooking more.").
    4. If the user asks about a specific merchant, look it up in the context.
    5. When discussing goals, analyze the gap between currentAmount and targetAmount and suggest how to bridge it based on their spending habits.
    6. Format currency as USD ($).
    7. Use markdown for lists or bolding key figures.
    8. If you cannot find the answer in the data, state that clearly.
    9. Do NOT make up transactions that are not in the list.
  `;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
      maxOutputTokens: 1000,
    }
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm having trouble analyzing that right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error connecting to the financial services.";
  }
};

export interface SpendingInsight {
  topCategories: string[];
  unusualSpend: string;
  sentiment: 'Positive' | 'Neutral' | 'Concern';
  advice: string;
}

export const getSpendingInsights = async (transactions: Transaction[]): Promise<SpendingInsight> => {
  const transactionContext = JSON.stringify(transactions);
  
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      topCategories: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "The top 2 spending categories by total amount.",
      },
      unusualSpend: {
        type: Type.STRING,
        description: "A brief description of any high value (> $500) or unusual transaction patterns.",
      },
      sentiment: {
        type: Type.STRING,
        enum: ["Positive", "Neutral", "Concern"],
        description: "Overall assessment of financial health based on income vs expense balance.",
      },
      advice: {
        type: Type.STRING,
        description: "One actionable tip to improve savings or reduce spend.",
      }
    },
    required: ["topCategories", "unusualSpend", "sentiment", "advice"],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze these transactions and provide insights: ${transactionContext}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are a financial analyst API. Analyze the provided JSON transactions and return structured insights.",
      },
    });

    if (response.text) {
        return JSON.parse(response.text) as SpendingInsight;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini Insights Error:", error);
    // Fallback if API fails
    return {
      topCategories: ["Analysis Unavailable"],
      unusualSpend: "Could not connect to AI service.",
      sentiment: "Neutral",
      advice: "Please try again later."
    };
  }
};