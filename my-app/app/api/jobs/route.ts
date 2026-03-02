import { NextRequest, NextResponse } from "next/server";
//contain only unique data
let jobs: any[] = [];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// Handle browser CORS preflight request
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("Received job data:", body);
    jobs.push(body);

    // Example: store in DB or process
    // await db.jobs.create(body);

    return NextResponse.json(
      {
        success: true,
        message: "Job received successfully",
        data: body,
      },
      { headers: CORS_HEADERS }  // ← CORS on success response too
    );

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Error receiving job data",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      data: jobs,
    },
    { headers: CORS_HEADERS }
  );
}