import { llm } from "../config/llm";
import Groq from "groq-sdk";
import { groq } from "../config/llm";
import { aiPromptWebsiteAnalyze,aiPromptAireccommends } from "../utils/aiPrompts";

export class AiService {
  private systemPrompt = `
You are a webpage tracking assistant. You will receive raw text extracted from a webpage. 
Your job is to identify what meaningful elements can be tracked over time such as prices, 
ratings, product names, stock status, dates, counts, metrics, or other measurable values. 
Explain what can be tracked, why it is trackable, and how often it may change. 
Do not summarize the page; only focus on discoverable tracking signals.
  `.trim();

  async chat(message: string): Promise<string> {
    const result = await llm.invoke([
      ["system", this.systemPrompt],
      ["user", message]
    ]);

    return result.content.toString();
  }

  async stream(
    message: string,
    onData: (data: string) => void,
    onEnd?: () => void
  ): Promise<void> {
    const stream = await llm.stream([
      ["system", this.systemPrompt],
      ["user", message]
    ]);

    for await (const chunk of stream) {
      for (const block of chunk.contentBlocks) {
        if (block.type === "text") {
          onData(block.text); // send partial output
        }
      }
    }

    if (onEnd) onEnd();
  }


async chat_groq(message: string,ai_type:string): Promise<string> {
  const chatCompletion = await getGroqChatCompletion(message,ai_type);
  // Print the completion returned by the LLM.
  console.log(chatCompletion.choices[0]?.message?.content || "");
  return chatCompletion.choices[0]?.message?.content || "";
}



}
async function getGroqChatCompletion(message: string,ai_type:string) {
  return groq.chat.completions.create({
    messages: [
      {
    role: "system",
content: ai_type=="ai_chat"?aiPromptWebsiteAnalyze.trim():aiPromptAireccommends.trim()
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
}
export const aiService = new AiService();
