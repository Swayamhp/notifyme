// app/dashboard/page.tsx
import DashboardLayout from '../dashboard/layout';
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import toast from 'react-hot-toast';
import TrackingPage from '@/components/Track';


export default async function DashboardPage() {
  const cookieStore = await  cookies()
  const token =  cookieStore.get("access_token")?.value
  console.log("This is token on dashboard",token);
  if(!token){
    redirect('/auth/login');
    return null;
  }

  const user =   await fetch('http://localhost:3000/api/user/me', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(r => r.json())
  console.log("This is user data on dashboard",user);

      if(user.email === undefined){
    return null;
  }
  
  return (
<main className="p-6 min-h-screen bg-primary text-white">

  {/* Header */}
  <div className="mb-8">
    <h1 className="text-3xl font-bold">Welcome back!</h1>
    <p className="opacity-80 mt-1">Your data looks good today.</p>
  </div>

  {/* Stats */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

    <div className="rounded-xl p-6 bg-secondary border-l-4 border-accent">
      <p className="text-sm opacity-80">Tracked Items</p>
      <p className="text-3xl font-semibold mt-2">128</p>
      <p className="text-xs text-accent mt-1">+14% this week</p>
    </div>

    <div className="rounded-xl p-6 bg-secondary border-l-4 border-accent">
      <p className="text-sm opacity-80">Active Alerts</p>
      <p className="text-3xl font-semibold mt-2">32</p>
      <p className="text-xs text-accent mt-1">+3 today</p>
    </div>

    <div className="rounded-xl p-6 bg-secondary border-l-4 border-accent">
      <p className="text-sm opacity-80">New Updates</p>
      <p className="text-3xl font-semibold mt-2">78</p>
      <p className="text-xs text-accent mt-1">+9 this hour</p>
    </div>

    <div className="rounded-xl p-6 bg-secondary border-l-4 border-danger">
      <p className="text-sm opacity-80">Errors</p>
      <p className="text-3xl font-semibold text-danger mt-2">2</p>
      <p className="text-xs text-danger mt-1">Requires attention</p>
    </div>

  </div>

  {/* Chart & Activity */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

    <div className="rounded-xl p-6 bg-secondary">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Tracking Overview</h2>
        <select className="bg-primary px-3 py-2 rounded text-sm">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>
      <div className="h-64 rounded-lg flex items-center justify-center bg-accent">
        Chart Placeholder
      </div>
    </div>

    <div className="rounded-xl p-6 bg-secondary">
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
      <div className="space-y-4">

        {[
          { src: 'Flipkart', action: 'Price dropped', time: '10m ago', color: 'accent' },
          { src: 'Amazon', action: 'New product found', time: '30m ago', color: 'accent' },
          { src: 'Myntra', action: 'Stock update', time: '1h ago', color: 'accent' },
          { src: 'Ajio', action: 'Out of stock', time: '3h ago', color: 'danger' },
        ].map((x, i) => (
          <div key={i} className="flex items-center space-x-3 p-3 rounded-lg bg-primary/50">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-${x.color}/40`}>
              <span className="font-semibold">{x.src.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm"><span className="font-semibold">{x.src}</span> {x.action}</p>
              <p className="text-xs opacity-80">{x.time}</p>
            </div>
          </div>
        ))}

      </div>
    </div>

  </div>
</main>

    )
}