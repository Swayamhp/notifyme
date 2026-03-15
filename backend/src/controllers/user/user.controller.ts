
import {Request,Response} from 'express'// adjust your import
import { UserService } from "../../services/user.service";
//Fetch user info from jwt auth middleware and return user info
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export async function getUserProfile(req: Request, res: Response) {
  try {
    const userService = new UserService();
    const userId = req.user.id;
    const userProfile = await userService.getUserProfileById(userId);
    return res.status(200).json(userProfile);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
}

export async function getMe(req: Request, res: Response) {
  try {
    const userService = new UserService();
    const userId = req.user.id;
    const user = await userService.getUserByid(userId);
    return res.status(200).json(user);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
}


