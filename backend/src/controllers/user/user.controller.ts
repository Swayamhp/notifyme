import { profile } from "node:console";
import { prisma } from "../../../lib/prisma"; 
import {Request,Response} from 'express'// adjust your import
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export async function getMe(req: Request, res: Response) {
  try {
    console.log('This is request from  get me',req.user);
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { details: true }
    });

    if (!user) return res.status(404).json({ error: "User not found" });

    return res.json({
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      isEmailVerified: user.isEmailVerified,
      authProvider: user.authProvider,
      details: user.details || null
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch user" });
  }
}
