import { Router } from "express";
import { getMe } from "../controllers/user/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/user/me", authMiddleware, getMe);

export default router;