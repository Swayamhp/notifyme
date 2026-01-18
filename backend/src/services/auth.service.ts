import  { prisma } from '../../lib/prisma';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AuthProvider } from '../../generated/prisma/enums';


export class AuthService {
  async register(email: string, password?: string,authProvider?:AuthProvider, authProviderId?: string) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error("Email already exists");
    let hash=null;
    if(!password && authProvider === AuthProvider.LOCAL){
      throw new Error("Password is required for local registration");
    }
    if(password) {
      hash = await bcrypt.hash(password, 10);
    }
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hash,
        authProvider,
        authProviderId,
        isEmailVerified: authProvider ? true : false, // Mark email as verified for OAuth users
      },
      select: {
        id: true,
        email: true,
        createdAt: true,
      },
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid credentials");
    if(!user.passwordHash) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error("Invalid credentials");

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );
    
    //store in https cookies
    return token;
  }
async generateGoogleJwt(email: string){
  const userId = (await prisma.user.findUnique({where:{email}}))?.id;
  if(!userId) throw new Error("User not found");
  const token = jwt.sign(
    { id: userId, email: email },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );
  return token;
}
  
}
