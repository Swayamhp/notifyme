import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
    const imageUrl = req.nextUrl.searchParams.get("url");

    if (!imageUrl) {
        return new Response("Missing url", { status: 400 });
    }

    try {
        const response = await fetch(imageUrl, {
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

        if (!response.ok) {
            return new Response("Failed to fetch image", { status: 500 });
        }

        const buffer = await response.arrayBuffer();
        const contentType =
            response.headers.get("content-type") || "image/jpeg";

        return new Response(buffer, {
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "public, max-age=86400"
            }
        });

    } catch (error) {
        return new Response("Error fetching image", { status: 500 });
    }
}