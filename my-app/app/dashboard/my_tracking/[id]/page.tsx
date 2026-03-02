import { cookies } from "next/headers";
import { Params } from "next/dist/server/request/params";
import TrackingInfoCard from "@/components/TrackingInfoCard";
import { div } from "framer-motion/client";
export default async function MyTrackingPage({ params }: { params: {id:String} }) {
  const cookie = await cookies();
  const token = cookie.get("access_token")?.value || "";
  const hostUrl = await  params;
  console.log("Host URL from params:", hostUrl.id); // Debug log
  const fetchTrackingData = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-tracking/${hostUrl.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch tracking data');
      }
      const data = await response.json();
      console.log("Fetched tracking data:", data); // Debug log
      return data;
    } catch (error) {
      console.error('Error fetching tracking data:', error);
      return [];
    }
  };
  const data = await fetchTrackingData();
   // Call the function to fetch tracking data
    return (
           <div className="w-full h-full flex flex-col gap-3">
            <div className="flex justify-between gap-3 items-center">
            <img src={data[0].websiteImage} className="w-10 h-10 rounded" />
              <h1 className="text-2xl font-bold text-text-primary">{data[0].hostUrl}</h1>
              <h1 className="text-large text-danger">Total: {data.length} tracking items</h1>
            </div>
            <div className="w-full h-full flex flex-col gap-3">
            {data.length > 0 ? (
              data.map((item: any) => (
                <TrackingInfoCard key={item.id} data={item} />
              ))
            ) : (
              <p className="text-center text-text-muted"> No tracking data found for this host.</p>
            )}
            {/* Render tracking data here */}
        </div>
        </div>
    )
}