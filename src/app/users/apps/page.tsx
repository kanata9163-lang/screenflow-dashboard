"use client";

import { CheckCircle2 } from "lucide-react";
import { getDemoStats } from "@/lib/demo-data";
import { AppUsageChart } from "@/components/Charts";

const APP_DETAILS = [
  { name: "VS Code", category: "コーディング", sessions: 12, avgDuration: "18m", totalSeconds: 12600, color: "#4285f4" },
  { name: "Chrome", category: "ブラウザ", sessions: 28, avgDuration: "5m", totalSeconds: 8400, color: "#ea4335" },
  { name: "Slack", category: "コミュニケーション", sessions: 15, avgDuration: "4m", totalSeconds: 3600, color: "#fbbc04" },
  { name: "Terminal", category: "コーディング", sessions: 20, avgDuration: "2m", totalSeconds: 2400, color: "#34a853" },
  { name: "Figma", category: "デザイン", sessions: 5, avgDuration: "6m", totalSeconds: 1800, color: "#ff6d01" },
  { name: "Notion", category: "ドキュメント", sessions: 8, avgDuration: "2.5m", totalSeconds: 1200, color: "#46bdc6" },
  { name: "Zoom", category: "コミュニケーション", sessions: 2, avgDuration: "7.5m", totalSeconds: 900, color: "#7baaf7" },
  { name: "Mail", category: "コミュニケーション", sessions: 6, avgDuration: "1.7m", totalSeconds: 600, color: "#f07b72" },
];

function formatTime(seconds: number): string {
  if (seconds >= 3600) return `${(seconds / 3600).toFixed(1)}h`;
  return `${Math.round(seconds / 60)}m`;
}

export default function AppsPage() {
  const stats = getDemoStats();
  const totalSeconds = APP_DETAILS.reduce((a, b) => a + b.totalSeconds, 0);

  return (
    <div className="max-w-[960px] mx-auto px-6 py-6">
      <h1 className="text-[20px] font-normal text-[#202124] mb-1">アプリ使用状況</h1>
      <p className="text-[13px] text-[#5f6368] mb-6">使用しているアプリケーションの詳細分析</p>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">使用アプリ数</span>
          <p className="text-[28px] text-[#202124] mt-1">{APP_DETAILS.length}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">合計使用時間</span>
          <p className="text-[28px] text-[#202124] mt-1">{formatTime(totalSeconds)}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">セッション数</span>
          <p className="text-[28px] text-[#202124] mt-1">{APP_DETAILS.reduce((a, b) => a + b.sessions, 0)}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="border border-[#dadce0] rounded-lg mb-6">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <h2 className="text-[14px] font-medium text-[#202124]">使用時間グラフ</h2>
            <CheckCircle2 size={14} className="text-[#1e8e3e]" />
          </div>
        </div>
        <div className="p-4">
          <AppUsageChart data={stats.top_apps} />
        </div>
      </div>

      {/* Detail table */}
      <div className="border border-[#dadce0] rounded-lg">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <h2 className="text-[14px] font-medium text-[#202124]">アプリ別詳細</h2>
            <CheckCircle2 size={14} className="text-[#1e8e3e]" />
          </div>
        </div>

        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[#dadce0] bg-[#f8f9fa]">
              <th className="text-left py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">アプリ名</th>
              <th className="text-left py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">カテゴリ</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">合計時間</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">セッション</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">平均時間</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">割合</th>
            </tr>
          </thead>
          <tbody>
            {APP_DETAILS.map((app, i) => (
              <tr key={i} className="border-b border-[#f1f3f4] last:border-0 hover:bg-[#f8f9fa] transition-colors">
                <td className="py-2.5 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: app.color }} />
                    <span className="text-[#202124] font-medium">{app.name}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-[#5f6368]">{app.category}</td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums font-medium">{formatTime(app.totalSeconds)}</td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums">{app.sessions}</td>
                <td className="py-2.5 px-4 text-right text-[#5f6368] tabular-nums">{app.avgDuration}</td>
                <td className="py-2.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-[50px] h-[4px] bg-[#e8eaed] rounded overflow-hidden">
                      <div className="h-full bg-[#4285f4] rounded" style={{ width: `${(app.totalSeconds / totalSeconds) * 100}%` }} />
                    </div>
                    <span className="text-[#202124] tabular-nums text-[12px]">{Math.round((app.totalSeconds / totalSeconds) * 100)}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
