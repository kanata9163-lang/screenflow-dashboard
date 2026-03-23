import { NextRequest, NextResponse } from "next/server";
import { getScreenshots, getScreenshotApps } from "@/lib/store";

/**
 * GET /api/screenshots?date=2026-03-23&app=Chrome&page=1
 * Returns screenshot list with pagination.
 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const date = sp.get("date") || undefined;
  const app = sp.get("app") || undefined;
  const page = parseInt(sp.get("page") || "1");

  const { items, total } = getScreenshots(date, app, page);
  const apps = getScreenshotApps(date);

  return NextResponse.json({ items, total, apps, page });
}
