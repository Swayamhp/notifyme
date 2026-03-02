"use client";

import GoogleLoginButton from "@/components/ui/GoogleSigninButton";
import { useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [loading, setLoading] = useState(false);

  function validate() {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setEmailError("Invalid email");
      valid = false;
    }

    if (password.length < 1) {
      setPasswordError("Password required");
      valid = false;
    }

    return valid;
  }

  async function handleLogin() {
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        toast.error(data?.message || "Login failed");
        return;
      }
      //add the token to local storage and redirect to dashboard
      const data = await res.json();
      console.log("Login response data:", data);
      localStorage.setItem("token", data.token);

      toast.success("Logged in!");
      window.location.href = "/dashboard";
    } catch {
      toast.error("Server unavailable");
    } finally {
      setLoading(false);
    }
  }
  function handleGoogleLogin() {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4">
      <div className="w-full max-w-sm bg-secondary rounded-2xl p-8 space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold text-white text-center space-y-2">
            Welcome back
          </h1>
          <p className="text-sm text-white/70 text-center">Log in to continue</p>
        </div>


        {/* Email */}
        <div className="space-y-1">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-md bg-primary text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && (
            <p className="ml-2 text-danger text-xs">{emailError}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-md bg-primary text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {passwordError && (
            <p className="ml-2 text-danger text-xs">{passwordError}</p>
          )}
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 rounded-md bg-accent text-white font-medium hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
        <GoogleLoginButton onClick={handleGoogleLogin} />

        <p className="text-sm text-white/70 text-center">
          Don't have an account?{" "}
          <a href="/auth/signup" className="text-accent hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
