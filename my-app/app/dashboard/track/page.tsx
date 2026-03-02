import TrackPanel from "../../../components/TrackPanel";
import { cookies } from "next/headers";

async function getUserId(token: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return "";

    const data = await res.json();
    return data.id || "";
  } catch {
    return "";
  }
}

export default async function Page() {
  const cookieStore =await cookies();
  const token = cookieStore.get("access_token")?.value || "";

  const userId = token ? await getUserId(token) : "";

  return (
    <TrackPanel
      serverToken={token}
      serverUserId={userId}
    />
  );
}
