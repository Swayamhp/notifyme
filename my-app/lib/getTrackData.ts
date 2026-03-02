export async function getTrackData(token:string) {
  try {
    console.log("Fetching track data with token:", token);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-tracking`, {
      
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Failed to fetch track data");
      return [];
    }
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching track data:", err);
    return [];
  }
}