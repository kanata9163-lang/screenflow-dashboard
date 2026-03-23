"use client";

import { Camera, Clock, Users, Layers, TrendingUp, MessageSquare } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { ActivityChart, CategoryChart, AppUsageChart, WeeklyTrendChart } from "@/components/Charts";
import { SessionTable } from "@/components/SessionTable";
import { getDemoStats, getWeeklyTrend } from "@/lib/demo-data";

export default function DashboardPage() {
  const stats = getDemoStats();
  const weeklyTrend = getWeeklyTrend();

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "long" })}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 px-3 py-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
          <span className="text-xs font-medium text-slate-600">Live Recording</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="スクリーンショット"
          value={stats.today_screenshots}
          subtitle="本日の撮影枚数"
          icon={Camera}
          color="indigo"
          trend={{ value: 12, label: "vs 昨日" }}
          className="animate-fade-in stagger-1"
        />
        <StatsCard
          title="稼働時間"
          value={`${stats.active_hours}h`}
          subtitle="アクティブな作業時間"
          icon={Clock}
          color="emerald"
          trend={{ value: 8, label: "vs 昨日" }}
          className="animate-fade-in stagger-2"
        />
        <StatsCard
          title="未分析"
          value={stats.unanalyzed}
          subtitle="AI分析待ち"
          icon={Layers}
          color="amber"
          className="animate-fade-in stagger-3"
        />
        <StatsCard
          title="コミュニケーション"
          value={stats.communication.length}
          subtitle="やり取りした相手"
          icon={Users}
          color="cyan"
          className="animate-fade-in stagger-4"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-800">時間帯別アクティビティ</h2>
              <p className="text-xs text-slate-400 mt-0.5">1時間ごとのスクリーンショット数</p>
            </div>
            <TrendingUp size={18} className="text-slate-400" />
          </div>
          <ActivityChart data={stats.hourly_activity} />
        </div>

        <div className="bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-800">作業カテゴリ</h2>
            <p className="text-xs text-slate-400 mt-0.5">今日の作業時間内訳</p>
          </div>
          <CategoryChart data={stats.categories} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-800">アプリ使用時間</h2>
              <p className="text-xs text-slate-400 mt-0.5">今日使用したアプリケーション</p>
            </div>
          </div>
          <AppUsageChart data={stats.top_apps} />
        </div>

        <div className="bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-800">週間トレンド</h2>
              <p className="text-xs text-slate-400 mt-0.5">過去7日間の推移</p>
            </div>
          </div>
          <WeeklyTrendChart data={weeklyTrend} />
        </div>
      </div>

      {/* Communication + Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={16} className="text-slate-400" />
            <h2 className="text-base font-semibold text-slate-800">コミュニケーション</h2>
          </div>
          <div className="space-y-3">
            {stats.communication.map((person, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold">
                    {person.name[0]}
                  </div>
                  <span className="text-sm font-medium text-slate-700">{person.name}</span>
                </div>
                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">
                  {person.count}回
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/60 p-5 animate-fade-in">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-800">作業セッション</h2>
            <p className="text-xs text-slate-400 mt-0.5">AI が検出した作業の流れ</p>
          </div>
          <SessionTable sessions={stats.recent_sessions} />
        </div>
      </div>
    </div>
  );
}
