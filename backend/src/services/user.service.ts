import {prisma} from "../../lib/prisma";

export class UserService {
  async getUserByid(userId: string) {
    // Get both user and details
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { details: true }
    });
    if (!user) throw new Error("User not found");
    return {
      id: user.id,
      email: user.email,
      name: user.details?.name || null,
      avatar: user.details?.avatar || null,
      isEmailVerified: user.isEmailVerified,
    };
  }
  async getUserProfileById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { details: true }
    });
    if (!user) throw new Error("User not found");

    return {
         id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      isEmailVerified: user.isEmailVerified,
      authProvider: user.authProvider,
      details: user.details || null
    };
  }
  async addUserInfoFromGoogle(userInfo: { email: string; name: string; picture: string }) {
    const existingUser = await prisma.user.findUnique({
      where: { email: userInfo.email },
    })
    const userId = existingUser?.id;
    const userDetailsExists = await prisma.userDetails.findUnique({
      where: { userId: userId! },
    });

    if (existingUser && !userDetailsExists) {
      await prisma.userDetails.create({
        data: {
          userId: userId!,
          name: userInfo.name,
          avatar: userInfo.picture,
        },
      });
    }
  }
   async getUserProfileById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { details: true }
    });
    if (!user) throw new Error("User not found");

    return {
         id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      isEmailVerified: user.isEmailVerified,
      authProvider: user.authProvider,
      details: user.details || null
    };
  }
}
