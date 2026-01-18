import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const llm = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY!,
  temperature: 0.7
});
import Groq from "groq-sdk";


export const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
