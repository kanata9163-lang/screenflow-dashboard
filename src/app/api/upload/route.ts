import { NextRequest, NextResponse } from "next/server";
import { addScreenshot } from "@/lib/store";

/**
 * POST /api/upload
 * Receives screenshot metadata from local Python agent.
 * Body: { timestamp, app_name, window_title, filepath, image_base64? }
 */
export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get("x-api-key");
    const expectedKey = process.env.SCREENFLOW_API_KEY;
    if (expectedKey && apiKey !== expectedKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { timestamp, app_name, window_title, filepath, image_base64 } = body;

    if (!timestamp || !app_name) {
      return NextResponse.json(
        { error: "timestamp and app_name are required" },
        { status: 400 }
      );
    }

    // TODO: If image_base64 is provided, store in Vercel Blob
    // For now we just store metadata
    const record = addScreenshot({
      timestamp,
      app_name,
      window_title: window_title || "",
      filepath: filepath || "",
      is_duplicate: false,
      analyzed: false,
    });

    return NextResponse.json({ status: "ok", id: record.id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
