import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { ArrowLeft, Check, Mail, Phone, MapPin, Calendar, Shield, Edit3, Save, LogOut, User, Lock, Key, Bell, CreditCard } from "lucide-react"

const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export default async function ProfilePage() {
  const cookieStore = await cookies()
  const token = cookieStore.get("access_token")?.value

  const res = await fetch(`${base}/user/profile`, {
    credentials: "include",
    headers: {
      Authorization: `Bearer ${token}`
    },
    cache: "no-store"
  })

  if (res.status === 401) redirect("/auth/login")

  const user = await res.json()
  console.log(user);  

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/90 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-6 md:mb-8">
          <a 
            href="/dashboard" 
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Dashboard</span>
          </a>
          <h1 className="text-3xl md:text-4xl font-bold mt-4 bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
            Profile Settings
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column - Profile & Account Info */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-secondary backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Avatar Section */}
                <div className="relative">
                  <img
                    src={user.details?.avatar || "/default-avatar.png"}
                    className="h-32 w-32 rounded-full object-cover border-4 border-accent shadow-lg"
                    alt="Profile"
                  />
                  {user.emailVerified && (
                    <div className="absolute bottom-2 right-2 bg-accent rounded-full p-1.5 border-2 border-primary">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold mb-1">{user.details?.name || "Unnamed User"}</h2>
                    <p className="text-gray-300">{user.email}</p>
                  </div>

                  {/* Provider Badge */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${user.authProvider === "GOOGLE" ? 'bg-gradient-to-r from-accent/20 to-secondary/20' : 'bg-accent/20'} border border-accent/30`}>
                    {user.authProvider === "GOOGLE" ? (
                      <>
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                        </svg>
                        <span>Google Account</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        <span>Email Account</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

          
            </div>

            {/* Quick Actions */}
            <div className="bg-secondary backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="/privacy" 
                  className="bg-secondary/30 hover:bg-secondary backdrop-blur-sm rounded-xl p-4 border border-accent/20 transition-all group"
                >
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="p-2 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                      <Shield className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-sm">Privacy</h4>
                  </div>
                </a>

                <a 
                  href="/security" 
                  className="bg-secondary/30 hover:bg-secondary backdrop-blur-sm rounded-xl p-4 border border-accent/20 transition-all group"
                >
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="p-2 bg-danger/20 rounded-lg group-hover:bg-danger/30 transition-colors">
                      <Lock className="w-5 h-5 text-danger" />
                    </div>
                    <h4 className="font-semibold text-sm">Security</h4>
                  </div>
                </a>

                <a 
                  href="/notifications" 
                  className="bg-secondary/30 hover:bg-secondary backdrop-blur-sm rounded-xl p-4 border border-accent/20 transition-all group"
                >
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="p-2 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                      <Bell className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-sm">Notifications</h4>
                  </div>
                </a>

                <a 
                  href="/billing" 
                  className="bg-secondary/30 hover:bg-secondary backdrop-blur-sm rounded-xl p-4 border border-accent/20 transition-all group"
                >
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="p-2 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
                      <CreditCard className="w-5 h-5 text-accent" />
                    </div>
                    <h4 className="font-semibold text-sm">Billing</h4>
                  </div>
                </a>
              </div>
            </div>

            {/* Account Info Card */}
            <div className="bg-secondary backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Account Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-accent/10">
                  <span className="text-gray-300">Status</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${user.emailVerified ? 'bg-green-500/20 text-green-300' : 'bg-danger/20 text-danger'}`}>
                    {user.emailVerified ? "Verified" : "Unverified"}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-accent/10">
                  <span className="text-gray-300">Account Type</span>
                  <span className="font-medium">{user.authProvider}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-accent/10">
                  <span className="text-gray-300">Member Since</span>
                  <span className="font-medium">
                    {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Last Updated</span>
                  <span className="font-medium">
                    {new Date(user.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Editable Form */}
          <div className="space-y-6">
            <div className="bg-secondary backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Edit3 className="w-5 h-5" />
                  Edit Profile
                </h3>
                <button
                  type="button"
                  className="text-danger hover:text-danger/80 text-sm font-medium flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>

              <form className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue={user.details?.name || ""}
                      className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                      placeholder="Enter your name"
                    />
                    <div className="absolute left-3 top-3.5 text-accent">
                      <User className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue={user.email}
                    disabled={user.authProvider === "GOOGLE"}
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  {user.authProvider === "GOOGLE" && (
                    <p className="text-xs text-gray-400 mt-1">Email managed by Google</p>
                  )}
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      defaultValue={user.details?.phone || ""}
                      className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 pl-11 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                    <div className="absolute left-3 top-3.5 text-accent">
                      <Phone className="w-5 h-5" />
                    </div>
                  </div>
                </div>


                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-accent hover:from-accent/90 hover:to-secondary/90 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Save Changes
                  </button>
                  <a
                    href="/dashboard"
                    className="flex-1 bg-primary hover:bg-primary/80 border border-accent/30 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 text-center"
                  >
                    Cancel
                  </a>
                </div>
              </form>
            </div>

            {/* Password Change Card */}
            <div className="bg-secondary backdrop-blur-sm rounded-2xl p-6 border border-accent/20">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Key className="w-5 h-5" />
                Change Password
              </h3>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Current Password</label>
                  <input
                    type="password"
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="Enter current password"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">New Password</label>
                  <input
                    type="password"
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="Enter new password"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Confirm New Password</label>
                  <input
                    type="password"
                    className="w-full bg-primary border border-accent/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    placeholder="Confirm new password"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent/20 hover:bg-accent/30 border border-accent/30 text-accent font-semibold py-3.5 px-6 rounded-xl transition-all duration-300"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Need help? <a href="/support" className="text-accent hover:text-accent/80 transition-colors">Contact Support</a></p>
        </div>
      </div>
    </div>
  )
}