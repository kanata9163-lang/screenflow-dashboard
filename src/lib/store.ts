/**
 * In-memory data store for the dashboard.
 * In production, replace with Vercel Postgres + Blob.
 * This works for demo/single-instance deployment.
 */

import type { Screenshot, WorkSession, DailyLog, Workflow } from "./types";

interface Store {
  screenshots: Screenshot[];
  sessions: WorkSession[];
  dailyLogs: DailyLog[];
  workflows: Workflow[];
  nextId: { screenshots: number; sessions: number; dailyLogs: number; workflows: number };
}

const store: Store = {
  screenshots: [],
  sessions: [],
  dailyLogs: [],
  workflows: [],
  nextId: { screenshots: 1, sessions: 1, dailyLogs: 1, workflows: 1 },
};

// --- Screenshots ---

export function addScreenshot(data: Omit<Screenshot, "id">): Screenshot {
  const record: Screenshot = { id: store.nextId.screenshots++, ...data };
  store.screenshots.push(record);
  return record;
}

export function getScreenshots(date?: string, appFilter?: string, page = 1, perPage = 50): { items: Screenshot[]; total: number } {
  let filtered = store.screenshots.filter((s) => !s.is_duplicate);
  if (date) filtered = filtered.filter((s) => s.timestamp.startsWith(date));
  if (appFilter) filtered = filtered.filter((s) => s.app_name === appFilter);
  filtered.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  const total = filtered.length;
  const items = filtered.slice((page - 1) * perPage, page * perPage);
  return { items, total };
}

export function getScreenshotApps(date?: string): string[] {
  const set = new Set<string>();
  for (const s of store.screenshots) {
    if (date && !s.timestamp.startsWith(date)) continue;
    if (s.app_name) set.add(s.app_name);
  }
  return [...set].sort();
}

export function getUnanalyzedCount(): number {
  return store.screenshots.filter((s) => !s.analyzed && !s.is_duplicate).length;
}

export function getTodayCount(): number {
  const today = new Date().toISOString().split("T")[0];
  return store.screenshots.filter((s) => s.timestamp.startsWith(today) && !s.is_duplicate).length;
}

export function getTotalCount(): number {
  return store.screenshots.length;
}

export function markAnalyzed(ids: number[]): void {
  const idSet = new Set(ids);
  for (const s of store.screenshots) {
    if (idSet.has(s.id)) s.analyzed = true;
  }
}

// --- Sessions ---

export function addSession(data: Omit<WorkSession, "id">): WorkSession {
  const record: WorkSession = { id: store.nextId.sessions++, ...data };
  store.sessions.push(record);
  return record;
}

export function getSessions(date?: string): WorkSession[] {
  let result = store.sessions;
  if (date) result = result.filter((s) => s.start_time.startsWith(date));
  return result.sort((a, b) => a.start_time.localeCompare(b.start_time));
}

// --- Daily Logs ---

export function upsertDailyLog(data: Omit<DailyLog, "id">): DailyLog {
  const existing = store.dailyLogs.find((l) => l.date === data.date);
  if (existing) {
    Object.assign(existing, data);
    return existing;
  }
  const record: DailyLog = { id: store.nextId.dailyLogs++, ...data };
  store.dailyLogs.push(record);
  return record;
}

export function getDailyLogs(limit = 30): DailyLog[] {
  return store.dailyLogs
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

// --- Workflows ---

export function addWorkflow(data: Omit<Workflow, "id">): Workflow {
  const existing = store.workflows.find((w) => w.name === data.name);
  if (existing) {
    existing.frequency += 1;
    return existing;
  }
  const record: Workflow = { id: store.nextId.workflows++, ...data };
  store.workflows.push(record);
  return record;
}

export function getWorkflows(): Workflow[] {
  return store.workflows.sort((a, b) => b.frequency - a.frequency);
}

// --- Stats ---

export function getStats() {
  const today = new Date().toISOString().split("T")[0];
  const todayScreenshots = store.screenshots.filter(
    (s) => s.timestamp.startsWith(today) && !s.is_duplicate
  );

  // App usage
  const appSeconds: Record<string, number> = {};
  for (const s of todayScreenshots) {
    appSeconds[s.app_name] = (appSeconds[s.app_name] || 0) + 5;
  }

  // Hourly activity
  const hourlyMap: Record<number, number> = {};
  for (const s of todayScreenshots) {
    const hour = parseInt(s.timestamp.split(" ")[1]?.split(":")[0] || "0");
    hourlyMap[hour] = (hourlyMap[hour] || 0) + 1;
  }

  return {
    total: store.screenshots.length,
    today: todayScreenshots.length,
    unanalyzed: getUnanalyzedCount(),
    appSeconds,
    hourlyActivity: Object.entries(hourlyMap).map(([h, c]) => ({
      hour: parseInt(h),
      count: c,
    })),
  };
}
