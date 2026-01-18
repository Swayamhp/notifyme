'use client'

import { useState } from "react"
import Sidebar from "./Sidebar"
import Header from "./Header2"

export default function DashboardShell({ user, children }: { user: any, children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-primary text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onMenuClick={() => setSidebarOpen(true)} />

        <div className="flex-1 overflow-auto px-6 py-4">
          {children}
        </div>
      </div>
    </div>
  )
}
