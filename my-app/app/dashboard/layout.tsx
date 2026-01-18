import DashboardShell from "@/components/DashboardShell"
import { cookies } from "next/headers"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const token = cookieStore.get("access_token")?.value

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  })

  const user = await res.json()

  return (
    <DashboardShell user={user}>
      {children}
    </DashboardShell>
  )
}
