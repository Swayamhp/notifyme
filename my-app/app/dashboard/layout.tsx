"use client";

import DashboardShell from "@/components/DashboardShell";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await fetch(`${API_URL}/user/profile`, {
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!res.ok) {
          console.log("No session, redirecting to login");
          router.push("/auth/login");
          return;
        }

        const data = await res.json();
        console.log("User from backend:", data);
        setUser(data);
      } catch (err) {
        console.error("Error getting user:", err);
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          <p className="mt-4 text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <div className="p-4 text-center text-white">Please log in to access the dashboard.</div>;
  }

  return (
    <DashboardShell user={user}>
      {children}
    </DashboardShell>
  );
}