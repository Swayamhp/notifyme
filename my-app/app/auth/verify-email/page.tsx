"use client"

import { useState } from "react"

export default function VerifyEmailPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function resendEmail() {
    try {
      setStatus("sending")

      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        credentials: "include"
      })

      if (!res.ok) {
        throw new Error("Failed")
      }

      setStatus("sent")
    } catch (e) {
      setStatus("error")
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-primary text-white px-4">
      <div className="max-w-md w-full bg-secondary rounded-xl p-6 shadow-xl text-center">

        <div className="w-16 h-16 mx-auto rounded-full bg-accent flex items-center justify-center text-2xl font-bold mb-4">
          @
        </div>

        <h1 className="text-2xl font-semibold mb-2">Verify your email</h1>

        <p className="opacity-80 text-sm mb-6">
          We sent a verification link to your email.  
          Please check your inbox to continue.
        </p>

        {status === "sent" && (
          <div className="text-accent text-sm mb-3">Verification email sent!</div>
        )}

        {status === "error" && (
          <div className="text-danger text-sm mb-3">Failed to send. Try again.</div>
        )}

        <button
          onClick={resendEmail}
          disabled={status === "sending"}
          className="w-full py-2 rounded-lg bg-accent text-white font-medium hover:bg-accent/80 disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Resend verification email"}
        </button>

        <p className="text-xs opacity-60 mt-4">
          Didn’t receive the mail? Check spam folder.
        </p>
      </div>
    </div>
  )
}
