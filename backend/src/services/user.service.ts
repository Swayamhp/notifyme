import {prisma} from "../../lib/prisma";

export class UserService {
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
}