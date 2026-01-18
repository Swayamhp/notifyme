import { Router } from "express";
import { AuthController } from "../controllers/auth/auth.controller";


const router = Router();
const auth = new AuthController();

router.post("/auth/signup", auth.register);
router.post("/auth/login", auth.login);
router.get("/auth/logout", auth.logout);
router.get("/auth/google", auth.googleAuth);
router.get("/auth/google/callback", auth.googleAuthCallback);

export default router;
