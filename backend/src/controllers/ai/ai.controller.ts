import { Request, Response } from "express";
import { aiService } from "../../services/ai.service";

export async function chatController(req: Request, res: Response) {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message is required" });

    const reply = await aiService.chat(message);
    return res.json({ reply });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "AI chat failed" });
  }
}
export async function streamController(req: Request, res: Response) {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message is required" });
    const stream = await aiService.stream(message, (data: string) => {
      // Here you can handle the streamed data chunks
      console.log("Received chunk:", data);
      res.write(data);
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "AI stream failed" });
  }
}
export async function chatGroqController(req: Request, res: Response) {
  try {
    const { message, type_ai } = req.body;
    console.log(req.body);
    if (!message) return res.status(400).json({ error: "message is required" });
    const chatCompletion = await aiService.chat_groq(JSON.stringify(message), type_ai);
    return res.json({ reply: chatCompletion });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "AI Groq chat failed" });
  }
}
export async function compareDescriptionAndResume(req:Request,res:Response){
  try{
    const {userInfo,jobInfo,ai_type} = req.body;
    if(!userInfo || !jobInfo) return res.status(400).json({error:"User info and job info are required"});
    const matchingPercentage = await aiService.chat_groq(userInfo,jobInfo,ai_type);
    return res.json({reply:matchingPercentage});

  }catch(err){
    return res.status(500).json({error:"Matching error"});
  }
}
