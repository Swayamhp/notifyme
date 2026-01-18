import {Router } from "express";
import { chatController,chatGroqController,streamController } from "../controllers/ai/ai.controller";

const router = Router();
router.post("/chat", chatController);
router.post("/ai/stream", streamController);
router.post("/ai/chat-groq", chatGroqController);
export default router;