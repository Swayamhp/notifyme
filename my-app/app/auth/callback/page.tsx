"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_URL}/user/me`, {
          credentials: "include",
        });

        if (res.ok) {
          const user = await res.json();
          if (user?.id) {
            router.push("/dashboard");
            return;
          }
        }
      } catch {
        // not authenticated yet — redirect to login
      }
      router.push("/auth/login");
    };

    checkAuth();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
        <p className="mt-4 text-white">Authenticating with Google...</p>
        <p className="mt-2 text-white/50 text-sm">Please wait while we sign you in</p>
      </div>
    </div>
  );
}
