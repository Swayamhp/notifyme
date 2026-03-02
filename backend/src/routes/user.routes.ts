import { Router } from "express";
import { getMe,getUserProfile } from "../controllers/user/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/user/profile", authMiddleware, getUserProfile);
router.get("/user/me", authMiddleware, getMe);

export default router;