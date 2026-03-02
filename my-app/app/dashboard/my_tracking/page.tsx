import MyTrackingPage from "../../../components/MyTracking";
import { getTrackData } from "../../../lib/getTrackData";
import { cookies } from "next/headers";
// demoTrackingData.ts



export default async function Page() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value || "";
  const data = await getTrackData(token);
  return (
    <div className="w-full h-full">
      <MyTrackingPage data={data} />
    </div>
  );
}
