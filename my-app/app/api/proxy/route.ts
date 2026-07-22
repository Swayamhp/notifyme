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
    },
  });

  const contentType = res.headers.get("Content-Type") || "";

  if (!contentType.includes("text/html")) {
    const buffer = await res.arrayBuffer();
    return new NextResponse(buffer, {
      headers: { "Content-Type": contentType },
    });
  }

  let html = await res.text();

  // Strip security headers that block iframe embedding
  const responseHeaders = new Headers();
  responseHeaders.set("Content-Type", "text/html; charset=utf-8");
  responseHeaders.set("X-Frame-Options", "ALLOWALL");

  // Inject <base> tag so relative URLs resolve against the original site
  // This avoids needing to rewrite every href/src manually
  const baseTag = `<base href="${target.origin}">`;
  html = html.replace("<head>", `<head>${baseTag}`);
  html = html.replace("<HEAD>", `<HEAD>${baseTag}`);

  return new NextResponse(html, {
    headers: responseHeaders,
  });
}