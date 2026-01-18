import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const target = searchParams.get("url");

  try {
    const res = await fetch(target!, { method: "HEAD" });

    return Response.json({
      reachable: res.ok,
      status: res.status,
    });
  } catch (err) {
    return Response.json({
      reachable: false,
      error: "Network error",
    });
  }
}