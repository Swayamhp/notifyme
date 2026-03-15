// components/Sidebar.tsx
'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

// Updated menu for tracking-style system
const menuItems = [
  { name: 'Overview', href: '/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3' },
  { name: 'Track', href: '/dashboard/track', icon: 'M4 6h16M4 10h10M4 14h7' },
  { name: 'My Trackings', href: '/dashboard/my_tracking', icon: 'M12 9v2m0 4h.01M10.29 3.86l-7.87 13.6A1 1 0 003.29 19h17.42a1 1 0 00.87-1.54l-7.87-13.6a1 1 0 00-1.74 0z' },
  { name: 'My Details', href: '/dashboard/my_data', icon: 'M5 3h14M5 3v18m14-18v18M3 21h18' },
  { name: 'Settings', href: '/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0' },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-45 transform bg-primary text-white transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>

      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-secondary px-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white font-bold">T</div>
          <h1 className="text-xl font-bold">Tracker</h1>
        </div>
        <button onClick={onClose} className="lg:hidden rounded-md p-2 hover:bg-secondary">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-accent text-white shadow-md'
                    : 'hover:bg-secondary'
                }`}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                </svg>
                <span className="font-medium">{item.name}</span>
                {isActive && <div className="ml-auto h-2 w-2 rounded-full bg-white" />}
              </a>
            )
          })}
        </div>

        {/* User section */}
        <div className="mt-8 border-t border-secondary pt-6 px-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center font-bold">A</div>
            <div>
              <p className="font-medium">Admin</p>
              <p className="text-sm opacity-70">Management</p>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  )
}
