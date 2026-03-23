"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Share2, Pencil } from "lucide-react";
import { MetricCard, DataCard, DataTable } from "@/components/StatsCard";
import { ActivityChart, CategoryChart, AppUsageChart, WeeklyTrendChart } from "@/components/Charts";
import { SessionTable } from "@/components/SessionTable";
import { getDemoStats, getWeeklyTrend } from "@/lib/demo-data";

export default function DashboardPage() {
  const stats = getDemoStats();
  const weeklyTrend = getWeeklyTrend();
  const [activeMetric, setActiveMetric] = useState(0);

  const todayLabel = new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-5">
      {/* GA4 Header bar */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="ga-chip active">
            <span className="w-4 h-4 rounded-full bg-[#1a73e8] text-white text-[10px] flex items-center justify-center mr-2">全</span>
            すべてのユーザー
          </div>
          <button className="ga-chip">
            <Plus size={14} className="mr-1" />
            比較を追加
          </button>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-[#5f6368]">
          <span>過去 28 日間</span>
          <span className="text-[#dadce0]">|</span>
          <span>{todayLabel}</span>
        </div>
      </div>

      {/* Page title */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[20px] font-normal text-[#202124]">作業分析の概要</h1>
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 rounded flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Share2 size={18} />
          </button>
          <button className="w-8 h-8 rounded flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Pencil size={18} />
          </button>
        </div>
      </div>

      {/* Metric selector row (GA4 style) */}
      <div className="flex items-end border-b border-[#dadce0] mb-6">
        <button className="p-2 text-[#5f6368] hover:bg-[#f1f3f4] rounded-full"><ChevronLeft size={20} /></button>
        <MetricCard
          label="スクリーンショット数"
          value={stats.today_screenshots}
          active={activeMetric === 0}
          onClick={() => setActiveMetric(0)}
        />
        <MetricCard
          label="アプリ数"
          value={stats.top_apps.length}
          active={activeMetric === 1}
          onClick={() => setActiveMetric(1)}
        />
        <MetricCard
          label="未分析"
          value={stats.unanalyzed}
          active={activeMetric === 2}
          onClick={() => setActiveMetric(2)}
        />
        <MetricCard
          label="稼働時間"
          value={`${stats.active_hours}h`}
          active={activeMetric === 3}
          onClick={() => setActiveMetric(3)}
        />
        <button className="p-2 text-[#5f6368] hover:bg-[#f1f3f4] rounded-full"><ChevronRight size={20} /></button>
      </div>

      {/* Main chart area */}
      <div className="mb-8">
        <ActivityChart data={stats.hourly_activity} />
      </div>

      {/* Data cards grid — GA4 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Category breakdown (donut) */}
        <DataCard
          title="作業カテゴリ"
          subtitle="今日の作業時間内訳"
          footerLink="カテゴリ詳細を表示"
        >
          <CategoryChart data={stats.categories} />
        </DataCard>

        {/* App usage */}
        <DataCard
          title="アプリ使用時間"
          subtitle="今日使用したアプリケーション"
          footerLink="アプリ詳細を表示"
        >
          <div className="mt-2">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-[#e8eaed]">
                  <th className="text-left py-1.5 font-normal text-[#5f6368]">アプリ名</th>
                  <th className="text-right py-1.5 font-normal text-[#5f6368]">使用時間</th>
                </tr>
              </thead>
              <tbody>
                {stats.top_apps.slice(0, 6).map((app, i) => {
                  const maxSec = stats.top_apps[0]?.seconds || 1;
                  return (
                    <tr key={i} className="border-b border-[#f1f3f4] last:border-0">
                      <td className="py-1.5">
                        <div className="flex items-center gap-2">
                          <div className="w-[50px] h-[6px] bg-[#e8eaed] rounded-sm overflow-hidden">
                            <div className="h-full bg-[#4285f4] rounded-sm" style={{ width: `${(app.seconds / maxSec) * 100}%` }} />
                          </div>
                          <span className="text-[#202124]">{app.name}</span>
                        </div>
                      </td>
                      <td className="py-1.5 text-right text-[#202124] tabular-nums">
                        {app.seconds >= 3600
                          ? `${(app.seconds / 3600).toFixed(1)}h`
                          : `${Math.round(app.seconds / 60)}m`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </DataCard>

        {/* Communication */}
        <DataCard
          title="コミュニケーション"
          subtitle="やり取りした相手"
          footerLink="詳細を表示"
        >
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[#e8eaed]">
                <th className="text-left py-1.5 font-normal text-[#5f6368]">相手</th>
                <th className="text-right py-1.5 font-normal text-[#5f6368]">回数</th>
              </tr>
            </thead>
            <tbody>
              {stats.communication.map((p, i) => (
                <tr key={i} className="border-b border-[#f1f3f4] last:border-0 hover:bg-[#f8f9fa]">
                  <td className="py-1.5 text-[#1a73e8]">{p.name}</td>
                  <td className="py-1.5 text-right text-[#202124] tabular-nums">{p.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataCard>

        {/* Weekly Trend */}
        <DataCard
          title="週間トレンド"
          subtitle="過去7日間の推移"
          footerLink="レポートを表示"
        >
          <WeeklyTrendChart data={weeklyTrend} />
        </DataCard>
      </div>

      {/* Sessions table */}
      <DataCard
        title="作業セッション"
        subtitle="AIが検出した作業の流れ"
        footerLink="すべてのセッションを表示"
      >
        <SessionTable sessions={stats.recent_sessions} />
      </DataCard>
    </div>
  );
}
