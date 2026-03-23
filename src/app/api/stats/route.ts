import { NextResponse } from "next/server";
import { getStats, getSessions, getDailyLogs, getWorkflows } from "@/lib/store";

/**
 * GET /api/stats
 * Returns dashboard stats for the current day.
 */
export async function GET() {
  const stats = getStats();
  const today = new Date().toISOString().split("T")[0];
  const sessions = getSessions(today);
  const recentLogs = getDailyLogs(7);
  const workflows = getWorkflows();

  return NextResponse.json({
    stats,
    sessions,
    recentLogs,
    workflows,
  });
}
