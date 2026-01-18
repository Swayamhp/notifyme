'use client'

import React, { use, useState } from 'react'
import { toast } from 'react-hot-toast/headless'
import { useRouter } from "next/navigation"

interface HeaderProps {
  onMenuClick: () => void
  user: any
}

export default  function Header({ onMenuClick,user }: HeaderProps) {

  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Price drop detected', time: '5 min ago', read: false },
    { id: 2, message: 'New product source added', time: '1 hour ago', read: false },
    { id: 3, message: 'Scan completed successfully', time: '2 hours ago', read: true },
  ])

  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const router = useRouter();

  const unreadCount = notifications.filter(n => !n.read).length
  const handleLogout = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/auth/logout', {
        method: 'GET',
        credentials: 'include',
      });
      if (res.ok) {
        router.push('/auth/login');
        toast.success("Logged out successfully!");
      }

    }catch(err){
      console.log("Error");
      toast.error("Error while logout!")
      
    }
  }
  const profilePictureElement = ()=>{
    if(user.details?.avatar){
      return <img src={user.details.avatar} alt="Profile" className="h-8 w-8 rounded-full object-cover" />
    }else{
      return <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center font-bold text-white">
      {user.details?.name ? user.details.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
      </div>
    }
  }
  const handleProfileClick = ()=>{
    router.push('/profile');
  }



  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-secondary bg-primary px-6 shadow">

      {/* Mobile */}
      <button
        onClick={onMenuClick}
        className="rounded-md p-2 text-white/80 hover:bg-secondary lg:hidden"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Search */}
      <div className="flex-1">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-white/40 pointer-events-none">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            placeholder="Search tracking..."
            className="block w-full rounded-lg bg-secondary py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-full p-2 text-white/80 hover:bg-secondary"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-xs font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />

              <div className="absolute right-0 z-40 mt-3 w-80 rounded-xl bg-primary/80 backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.4)] ring-1 ring-secondary/40 overflow-hidden">
                
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-secondary/40">
                  <h3 className="font-medium text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="text-[10px] bg-danger px-2 py-1 rounded-full uppercase tracking-tight">
                      {unreadCount} new
                    </span>
                  )}
                </div>

                {/* List */}
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 cursor-pointer transition 
                      ${!n.read ? 'bg-accent/20' : ''}
                      hover:bg-accent/30`}
                    >
                      <p className="text-sm font-medium">{n.message}</p>
                      <p className="text-xs opacity-60 mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <button className="w-full text-center text-sm py-2 text-accent hover:bg-secondary/30 transition">
                  Mark all as read
                </button>
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-3 rounded-lg p-1 hover:bg-secondary cursor-pointer"
          >
            {profilePictureElement()}
            <div className="hidden md:block text-left text-white">
              <p className="text-sm font-medium">{user.details?.name.split(" ")[0] || user.email}</p>
              <p className="text-xs opacity-60">Control Panel</p>
            </div>
            <svg className="h-5 w-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowProfileMenu(false)} />

              <div className="absolute right-0 z-40 mt-3 w-52 rounded-xl bg-secondary/50 backdrop-blur-xl shadow-[0_0_25px_rgba(0,0,0,0.4)] ring-1 ring-secondary/40 overflow-hidden">
                
                <div className="px-4 py-3 border-b border-secondary/40">
                  <p className="text-sm font-medium text-white">Admin</p>
                  <p className="text-xs opacity-60">Control Panel</p>
                </div>

                <div className="py-2">
                  <div className="px-4 py-2 text-sm hover:bg-secondary/30 cursor-pointer"
                  onClick={handleProfileClick}>Profile</div>
                  <div className="px-4 py-2 text-sm hover:bg-secondary/30 cursor-pointer">Settings</div>
                </div>

                <div className="border-t border-secondary/40">
                  <div className="px-4 py-2 text-sm font-bold text-danger hover:bg-secondary/30 cursor-pointer"
                  onClick={handleLogout}>
                    Sign out
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
