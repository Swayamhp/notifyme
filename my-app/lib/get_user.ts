//get the token from cookies
"use client"
import Cookies from "js-cookie";

export const getUserToken = (): string | undefined => {
  return Cookies.get("token");
};