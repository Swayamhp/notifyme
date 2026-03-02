import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url).searchParams.get("url");
  const isMobile = new URL(req.url).searchParams.get("mobile") === "1";

  if (!url) {
    return NextResponse.json({ error: "URL missing" }, { status: 400 });
  }

  const target = new URL(url);

  const UA = isMobile
    ? "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0) AppleWebKit/605.1.15 Mobile"
    : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120";

  const res = await fetch(target.toString(), {
    headers: {
  "User-Agent": UA,
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
  "Accept-Encoding": "gzip, deflate, br",
  "Connection": "keep-alive",
  "Upgrade-Insecure-Requests": "1",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Cache-Control": "max-age=0"
} 
  });

  const contentType = res.headers.get("Content-Type") || "";

  if (!contentType.includes("text/html")) {
    const buffer = await res.arrayBuffer();
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType
      }
    });
  }

  let html = await res.text();

  html = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");

  html = html.replace(/(href|src)="([^"]+)"/g, (match, attr, link) => {
    try {
      const resolved = new URL(link, target.origin).toString();
      return `${attr}="/api/proxy?url=${encodeURIComponent(resolved)}&mobile=${isMobile ? 1 : 0}"`;
    } catch {
      return match;
    }
  });

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8"
    }
  });
}
