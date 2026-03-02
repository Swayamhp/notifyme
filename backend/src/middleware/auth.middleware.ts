import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    // attach to request so controllers can read it
    (req as any).user = decoded;
    console.log('Decoded JWT *****************:', decoded);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
