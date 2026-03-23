import type { DashboardStats, Screenshot, WorkSession, DailyLog, Workflow, StorageStats } from "./types";

const COLORS = {
  coding: "#4f46e5",
  meeting: "#8b5cf6",
  email: "#f59e0b",
  chat: "#06b6d4",
  research: "#10b981",
  document: "#ec4899",
  design: "#f97316",
  other: "#94a3b8",
};

const APP_COLORS: Record<string, string> = {
  "VS Code": "#007acc",
  "Chrome": "#4285f4",
  "Slack": "#4a154b",
  "Figma": "#f24e1e",
  "Terminal": "#2d2d2d",
  "Notion": "#000000",
  "Zoom": "#2d8cff",
  "Mail": "#1a73e8",
  "Finder": "#4a90d9",
  "Safari": "#006cff",
};

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function getDemoStats(): DashboardStats {
  return {
    total_screenshots: 2847,
    today_screenshots: 342,
    unanalyzed: 18,
    active_hours: 7.5,
    top_apps: [
      { name: "VS Code", seconds: 12600, color: APP_COLORS["VS Code"] },
      { name: "Chrome", seconds: 8400, color: APP_COLORS["Chrome"] },
      { name: "Slack", seconds: 3600, color: APP_COLORS["Slack"] },
      { name: "Terminal", seconds: 2400, color: APP_COLORS["Terminal"] },
      { name: "Figma", seconds: 1800, color: APP_COLORS["Figma"] },
      { name: "Notion", seconds: 1200, color: APP_COLORS["Notion"] },
      { name: "Zoom", seconds: 900, color: APP_COLORS["Zoom"] },
      { name: "Mail", seconds: 600, color: APP_COLORS["Mail"] },
    ],
    categories: [
      { name: "coding", minutes: 210, color: COLORS.coding },
      { name: "research", minutes: 90, color: COLORS.research },
      { name: "meeting", minutes: 60, color: COLORS.meeting },
      { name: "chat", minutes: 45, color: COLORS.chat },
      { name: "document", minutes: 30, color: COLORS.document },
      { name: "email", minutes: 15, color: COLORS.email },
    ],
    hourly_activity: [
      { hour: 6, count: 0 }, { hour: 7, count: 2 }, { hour: 8, count: 8 },
      { hour: 9, count: 45 }, { hour: 10, count: 52 }, { hour: 11, count: 48 },
      { hour: 12, count: 12 }, { hour: 13, count: 38 }, { hour: 14, count: 55 },
      { hour: 15, count: 50 }, { hour: 16, count: 42 }, { hour: 17, count: 35 },
      { hour: 18, count: 15 }, { hour: 19, count: 5 }, { hour: 20, count: 0 },
    ],
    recent_sessions: [
      { id: 1, start_time: `${todayStr()} 09:00:00`, end_time: `${todayStr()} 10:30:00`, app_name: "VS Code", category: "coding", description: "APIエンドポイントの実装とユニットテスト作成", communication_with: "" },
      { id: 2, start_time: `${todayStr()} 10:30:00`, end_time: `${todayStr()} 11:00:00`, app_name: "Slack", category: "chat", description: "田中さんとデザインレビューについて相談", communication_with: "田中" },
      { id: 3, start_time: `${todayStr()} 11:00:00`, end_time: `${todayStr()} 12:00:00`, app_name: "Zoom", category: "meeting", description: "スプリントプランニングミーティング", communication_with: "チーム全員" },
      { id: 4, start_time: `${todayStr()} 13:00:00`, end_time: `${todayStr()} 14:30:00`, app_name: "VS Code", category: "coding", description: "フロントエンドのダッシュボードコンポーネント作成", communication_with: "" },
      { id: 5, start_time: `${todayStr()} 14:30:00`, end_time: `${todayStr()} 15:00:00`, app_name: "Chrome", category: "research", description: "Recharts ライブラリのドキュメント調査", communication_with: "" },
      { id: 6, start_time: `${todayStr()} 15:00:00`, end_time: `${todayStr()} 16:30:00`, app_name: "VS Code", category: "coding", description: "グラフコンポーネントの実装とスタイリング", communication_with: "" },
    ],
    communication: [
      { name: "田中", count: 8 },
      { name: "佐藤", count: 5 },
      { name: "山田", count: 3 },
      { name: "鈴木", count: 2 },
    ],
  };
}

export function getDemoScreenshots(): Screenshot[] {
  const today = todayStr();
  return Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    timestamp: `${today} ${String(9 + Math.floor(i / 3)).padStart(2, "0")}:${String((i % 3) * 20).padStart(2, "0")}:00`,
    filepath: `data/screenshots/${today}/${String(9 + Math.floor(i / 3)).padStart(2, "0")}-${String((i % 3) * 20).padStart(2, "0")}-00.jpg`,
    app_name: ["VS Code", "Chrome", "Slack", "Terminal", "Figma", "Notion"][i % 6],
    window_title: [
      "main.py - ScreenFlow",
      "Google Analytics - Dashboard",
      "#general - Slack",
      "~/projects/screenflow",
      "Dashboard Design - Figma",
      "Sprint Notes - Notion",
    ][i % 6],
    is_duplicate: false,
    analyzed: i < 20,
  }));
}

export function getDemoWorkflows(): Workflow[] {
  return [
    {
      id: 1,
      name: "コードレビューフロー",
      description: "PRのコードレビューを行う際の標準的な手順",
      steps: [
        { order: 1, action: "GitHubでPRを開く" },
        { order: 2, action: "変更差分を確認" },
        { order: 3, action: "ローカルでブランチをチェックアウト" },
        { order: 4, action: "テストを実行して確認" },
        { order: 5, action: "レビューコメントを記入" },
        { order: 6, action: "Approve or Request Changes" },
      ],
      frequency: 15,
      created_at: yesterdayStr(),
    },
    {
      id: 2,
      name: "デプロイメントフロー",
      description: "本番環境へのデプロイ手順",
      steps: [
        { order: 1, action: "mainブランチの最新を確認" },
        { order: 2, action: "CIパイプラインの成功を確認" },
        { order: 3, action: "ステージング環境でテスト" },
        { order: 4, action: "デプロイコマンド実行" },
        { order: 5, action: "本番モニタリング確認" },
      ],
      frequency: 8,
      created_at: yesterdayStr(),
    },
    {
      id: 3,
      name: "朝のルーティン",
      description: "毎朝の作業開始時に行うルーティン",
      steps: [
        { order: 1, action: "Slackの未読メッセージ確認" },
        { order: 2, action: "メール確認・返信" },
        { order: 3, action: "Notionで今日のタスク確認" },
        { order: 4, action: "GitHubのNotification確認" },
      ],
      frequency: 22,
      created_at: yesterdayStr(),
    },
  ];
}

export function getDemoReports(): DailyLog[] {
  const logs: DailyLog[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    logs.push({
      id: i + 1,
      date: dateStr,
      summary: i === 0
        ? "APIエンドポイントの実装とフロントエンドのダッシュボードUI作成に注力。午前中にスプリントプランニングを実施。"
        : i === 1
        ? "バグ修正と新機能のテスト作成。午後はデザインレビューミーティング。"
        : "通常の開発作業。コードレビューとドキュメント更新。",
      time_breakdown: {
        coding: 180 + Math.floor(Math.random() * 60),
        research: 40 + Math.floor(Math.random() * 40),
        meeting: 30 + Math.floor(Math.random() * 45),
        chat: 20 + Math.floor(Math.random() * 30),
        document: 10 + Math.floor(Math.random() * 20),
        email: 10 + Math.floor(Math.random() * 15),
      },
      app_stats: {
        "VS Code": 10000 + Math.floor(Math.random() * 5000),
        "Chrome": 5000 + Math.floor(Math.random() * 4000),
        "Slack": 2000 + Math.floor(Math.random() * 2000),
        "Terminal": 1500 + Math.floor(Math.random() * 1500),
        "Zoom": Math.floor(Math.random() * 3600),
      },
      communication_stats: {
        "田中": 5 + Math.floor(Math.random() * 5),
        "佐藤": 2 + Math.floor(Math.random() * 4),
        "山田": Math.floor(Math.random() * 3),
      },
    });
  }
  return logs;
}

export function getDemoStorageStats(): StorageStats {
  return {
    total_files: 2847,
    total_size_mb: 534.2,
    total_records: 2847,
    unanalyzed: 18,
    days: 12,
    db_size_mb: 2.1,
    retention_days: 30,
  };
}

export function getWeeklyTrend(): { date: string; screenshots: number; activeMinutes: number }[] {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayName = ["日", "月", "火", "水", "木", "金", "土"][d.getDay()];
    data.push({
      date: `${d.getMonth() + 1}/${d.getDate()} (${dayName})`,
      screenshots: i === 0 ? 342 : 250 + Math.floor(Math.random() * 200),
      activeMinutes: i === 0 ? 450 : 300 + Math.floor(Math.random() * 200),
    });
  }
  return data;
}
