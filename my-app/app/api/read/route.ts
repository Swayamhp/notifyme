import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const link = searchParams.get("url")
  if (!link) return NextResponse.json({ error: "missing url" })

  const html = await fetch(link).then(r => r.text())

  // very naive html to text
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()

  return NextResponse.json({ text })
}



