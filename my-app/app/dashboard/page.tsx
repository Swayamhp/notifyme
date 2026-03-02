// app/dashboard/page.tsx
import DashboardLayout from '../dashboard/layout';
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import toast from 'react-hot-toast';
import TrackingPage from '@/components/Track';
import { h1 } from 'framer-motion/client';
import Button from '@/components/ui/Button';
import Overview from '@/components/Overview';


export default async function DashboardPage() {
  const cookieStore = await  cookies()
  const token =  cookieStore.get("access_token")?.value
  if(!token){
    redirect('/auth/login');
    return null;
  }

  const user =   await fetch('http://localhost:3000/api/user/me', {
    method: "GET",
      credentials: "include",
  }).then(r => r.json())

      
  
  return (
    <>
     <Overview  />
    </>
  )
}