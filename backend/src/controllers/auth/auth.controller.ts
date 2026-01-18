import  { Request, Response } from "express";
import { AuthService } from "../../services/auth.service";
import axios from "axios";
import jwt from "jsonwebtoken";
import { AuthProvider } from "../../../generated/prisma/enums";
import { UserService } from "../../services/user.service";
import { getMe } from "../user/user.controller";

const authService = new AuthService();
const userService = new UserService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await authService.register(email, password);
      return res.status(201).json({ user });
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const token = await authService.login(email, password);

      res.cookie("access_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7
      });

      return res.status(200).json({ success: true });
      
    } catch (err: any) {
      return res.status(401).json({ message: err.message });
    }
  }
  async logout(req: Request, res: Response) {
    try {
      //checking for already logged out 
      if (!req.cookies.access_token) {
        return res.status(400).json({ message: "User already logged out" });
      }
      res.clearCookie("access_token");
      return res.status(200).json({ message: "Logged out successfully" });
      
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  async googleAuth(req: Request, res: Response) {
    try {
      console.log("THis is entering code");
      const redirectURL =  
        `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}` +
        `&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}` +
        `&response_type=code&scope=openid%20email%20profile`;
       return  res.redirect(redirectURL);
 
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }
  async googleAuthCallback(req: Request, res: Response) {
  const code = req.query.code;

  // exchange code for tokens
  const tokenRes = await axios.post("https://oauth2.googleapis.com/token", {
    client_id: process.env.GOOGLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_CLIENT_SECRET_KEY,
    code,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    grant_type: "authorization_code"
  });

  // verify & create session
  const id_token = tokenRes.data.id_token;
  const userInfo = JSON.parse(Buffer.from(id_token.split(".")[1], "base64").toString());
  console.log("This is user info ",userInfo)
    //add auth user to db
   const user = authService.register(userInfo.email, undefined, AuthProvider.GOOGLE, userInfo.sub).catch(err => {
    console.log("User already exists, proceeding to login.",err);
   });
   // Add user details to UserDetails table
   userService.addUserInfoFromGoogle(userInfo).catch(err => {
    console.log("Error adding user info from Google:", err);
   });
  //create google JWT 
  //create token
  const token = await authService.generateGoogleJwt(userInfo.email);
  res.cookie("access_token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
  })
    // redirect to frontend logged in
    res.redirect(`${process.env.FRONTEND_URL}/dashboard`);  
  };


  // async profile(req: Request, res: Response) {
  //   try {
  //     // assume auth middleware already sets req.user
  //     return res.status(200).json({ user: req.user });
  //   } catch (err: any) {
  //     return res.status(400).json({ message: err.message });
  //   }
  // }
}
