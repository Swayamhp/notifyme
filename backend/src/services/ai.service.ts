import { llm } from "../config/llm";
import Groq from "groq-sdk";
import { groq } from "../config/llm";
import AiPrompt from "../utils/aiPrompts";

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


  async chat_groq(userInfo: any, jobInfo: any, ai_type: string): Promise<string> {
    let chatCompletion;
    if(ai_type === "job_matching"){
      chatCompletion = await aiCompareJobDesc(userInfo, jobInfo);
    }else 
     chatCompletion = await getGroqChatCompletion(userInfo, ai_type);
    // Print the completion returned by the LLM.
    console.log(chatCompletion.choices[0]?.message?.content || "");
    return chatCompletion.choices[0]?.message?.content || "";
  }



}
const prompts = new AiPrompt();
async function getGroqChatCompletion(message: string, ai_type: string) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: prompts.getPrompt(ai_type)
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
}
async function aiCompareJobDesc(userInfo: any, jobInfo: any){
  return groq.chat.completions.create({
    messages:[
      {
        role:"system",
        content:`
        You are expert in matching job description with user skills , 
        you will be given job description and user information 
        where you need to give like this object
        {
          matching: "29%",  // percentage of matching
          skills_matched: [],  // skills matched
          skills_not_matched: [],  // skills not matched
          eligibility_status: "eligible",  // eligible or not
          salary: "50000",  // salary
          experience: "1 year"  // experience
        
       }`
      },
      {
        role:"user",
        content:`This is user information ${JSON.stringify(userInfo)} and this is job information ${JSON.stringify(jobInfo)}`
      }

    ], model:"openai/gpt-oss-20b"
  })

}
export const aiService = new AiService();
