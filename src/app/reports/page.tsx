"use client";

import { BarChart3, Calendar, ChevronRight } from "lucide-react";
import { getDemoReports } from "@/lib/demo-data";

const CATEGORY_LABELS: Record<string, string> = {
  coding: "コーディング",
  meeting: "会議",
  email: "メール",
  chat: "チャット",
  research: "調査",
  document: "ドキュメント",
  design: "デザイン",
  other: "その他",
};

const CATEGORY_COLORS: Record<string, string> = {
  coding: "bg-indigo-500",
  meeting: "bg-purple-500",
  email: "bg-amber-500",
  chat: "bg-cyan-500",
  research: "bg-emerald-500",
  document: "bg-pink-500",
  design: "bg-orange-500",
  other: "bg-slate-500",
};

function formatSeconds(seconds: number): string {
  if (seconds >= 3600) return `${(seconds / 3600).toFixed(1)}h`;
  if (seconds >= 60) return `${Math.round(seconds / 60)}m`;
  return `${seconds}s`;
}

export default function ReportsPage() {
  const reports = getDemoReports();

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-sm text-slate-500 mt-0.5">日次・週次の作業レポート</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
          <Calendar size={14} />
          <span>過去7日間</span>
        </div>
      </div>

      {/* Report Cards */}
      <div className="space-y-4">
        {reports.map((report, idx) => {
          const totalMinutes = Object.values(report.time_breakdown).reduce((a, b) => a + b, 0);
          const isToday = report.date === new Date().toISOString().split("T")[0];
          const dayName = new Date(report.date).toLocaleDateString("ja-JP", { weekday: "short" });

          return (
            <div
              key={report.id}
              className={`bg-white rounded-xl border overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 animate-fade-in ${
                isToday ? "border-indigo-200 ring-1 ring-indigo-100" : "border-slate-200/60"
              }`}
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isToday ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-500"
                    }`}>
                      <BarChart3 size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-semibold text-slate-800">{report.date}</h2>
                        <span className="text-xs text-slate-400">({dayName})</span>
                        {isToday && (
                          <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-semibold">TODAY</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        合計 {Math.round(totalMinutes / 60 * 10) / 10}時間
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300" />
                </div>

                {/* Summary */}
                {report.summary && (
                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">{report.summary}</p>
                )}

                {/* Time breakdown bar */}
                <div className="mb-4">
                  <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div
                        key={cat}
                        className={`${CATEGORY_COLORS[cat] || CATEGORY_COLORS.other} rounded-full transition-all`}
                        style={{ width: `${(mins / totalMinutes) * 100}%` }}
                        title={`${CATEGORY_LABELS[cat] || cat}: ${mins}分`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div key={cat} className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${CATEGORY_COLORS[cat] || CATEGORY_COLORS.other}`} />
                        <span className="text-[11px] text-slate-500">
                          {CATEGORY_LABELS[cat] || cat} {mins}分
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* App stats + Communication */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">使用アプリ</h3>
                    <div className="space-y-1.5">
                      {Object.entries(report.app_stats)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 5)
                        .map(([app, secs]) => (
                          <div key={app} className="flex items-center justify-between">
                            <span className="text-xs text-slate-600">{app}</span>
                            <span className="text-xs font-medium text-slate-700">{formatSeconds(secs)}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">コミュニケーション</h3>
                    {Object.keys(report.communication_stats).length > 0 ? (
                      <div className="space-y-1.5">
                        {Object.entries(report.communication_stats).map(([person, count]) => (
                          <div key={person} className="flex items-center justify-between">
                            <span className="text-xs text-slate-600">{person}</span>
                            <span className="text-xs font-medium text-slate-700">{count}回</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">データなし</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
