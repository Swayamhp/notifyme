import {Router } from "express";
import { chatController,chatGroqController,compareDescriptionAndResume,streamController } from "../controllers/ai/ai.controller";

const router = Router();
router.post("/chat", chatController);
router.post("/ai/stream", streamController);
router.post("/ai/chat-groq", compareDescriptionAndResume);
export default router;