import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;

export interface TokenPayload {
  id: string;
  email?: string;
  role?: string;
}

export function getUserFromToken(token?: string): TokenPayload | null {
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, SECRET) as TokenPayload;
    return decoded;
  } catch (err) {
    return null;
  }
}
