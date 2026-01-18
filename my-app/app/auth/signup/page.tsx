"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import GoogleSignUpButton from "@/components/ui/GoogleSigninButton";
import { useRouter } from "next/navigation";



export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [serverError, setServerError] = useState("");

  const [loading, setLoading] = useState(false);
  const navigate = useRouter();

  function validate() {
    let valid = true;

    setEmailError("");
    setPasswordError("");
    setConfirmError("");
    setServerError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Invalid email");
      valid = false;
    }

    if (password.length < 6) {
      setPasswordError("Minimum 6 characters");
      valid = false;
    }

    if (password !== confirmPassword) {
      setConfirmError("Passwords don't match");
      valid = false;
    }

    return valid;
  }

  async function handleSignup() {
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        toast.error(data?.message || "Signup failed");
        throw new Error(data?.message || "Signup failed");
      }
      toast.success("Account created successfully!");
      navigate.push("/auth/login");
    } catch (err: any) {
      toast.error(err.message || "Unable to create account");
      setServerError(err.message || "Unable to create account");
    } finally {
      setLoading(false);
    }
  }
  async function handleGoogleSignup() {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
    } catch (err) {
      toast.error("Google signup failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary px-4">
      <div className="w-full max-w-sm bg-secondary rounded-2xl p-8 space-y-5">
        <h1 className="text-2xl font-semibold text-white text-center">Create account</h1>
        <p className="text-white/70 text-sm text-center">Start tracking what matters to you</p>

        {/* Email */}
        <div className="space-y-1">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-md bg-primary text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            value={email}
            onFocus={() => setEmailError("")}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && <p className="ml-2 text-danger text-xs">{emailError}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-md bg-primary text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            value={password}
            onFocus={() => setPasswordError("")}
            onChange={(e) => setPassword(e.target.value)}
          />
          {passwordError && <p className="ml-2 text-danger text-xs">{passwordError}</p>}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1">
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 rounded-md bg-primary text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
            value={confirmPassword}
            onFocus={() => setConfirmError("")}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {confirmError && <p className="ml-2 text-danger text-xs">{confirmError}</p>}
        </div>



        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full py-3 rounded-md bg-accent text-white font-medium hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>
        <GoogleSignUpButton onClick={handleGoogleSignup} />

        <p className="text-sm text-white/70 text-center">
          Already have an account?{" "}
          <a href="/auth/login" className="text-accent hover:underline">Login</a>
        </p>
      </div>
    </div>
  );
}
