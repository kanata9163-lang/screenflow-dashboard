"use client";

import { CheckCircle2, ChevronRight, Calendar } from "lucide-react";
import { getDemoReports } from "@/lib/demo-data";

const CATEGORY_LABELS: Record<string, string> = {
  coding: "コーディング", meeting: "会議", email: "メール",
  chat: "チャット", research: "調査", document: "ドキュメント",
  design: "デザイン", other: "その他",
};

const CATEGORY_COLORS: Record<string, string> = {
  coding: "#4285f4", meeting: "#9334e6", email: "#f9ab00",
  chat: "#12b5cb", research: "#34a853", document: "#e52592",
  design: "#ff6d01", other: "#80868b",
};

function formatSeconds(seconds: number): string {
  if (seconds >= 3600) return `${(seconds / 3600).toFixed(1)}h`;
  return `${Math.round(seconds / 60)}m`;
}

export default function ReportsPage() {
  const reports = getDemoReports();
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-5">
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-[22px] font-normal text-[#202124]">日次レポート</h1>
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-[#5f6368]" />
          <span className="text-[12px] text-[#5f6368]">過去7日間</span>
        </div>
      </div>
      <p className="text-[13px] text-[#5f6368] mb-6">日ごとの作業サマリーと詳細分析</p>

      <div className="space-y-3">
        {reports.map((report) => {
          const totalMinutes = Object.values(report.time_breakdown).reduce((a, b) => a + b, 0);
          const isToday = report.date === today;
          const dayName = new Date(report.date).toLocaleDateString("ja-JP", { weekday: "short" });

          return (
            <div key={report.id} className={`ga-card ${isToday ? "ring-1 ring-[#1a73e8]" : ""}`}>
              <div className="px-4 py-3">
                {/* Date header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[14px] font-medium text-[#202124]">
                      {report.date} ({dayName})
                    </h2>
                    {isToday && (
                      <span className="text-[10px] bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded font-medium">TODAY</span>
                    )}
                    <CheckCircle2 size={16} className="text-[#1e8e3e]" />
                  </div>
                  <span className="text-[12px] text-[#5f6368]">
                    合計 {Math.round(totalMinutes / 60 * 10) / 10}時間
                  </span>
                </div>

                {/* Summary */}
                {report.summary && (
                  <p className="text-[13px] text-[#3c4043] mb-3 leading-relaxed">{report.summary}</p>
                )}

                {/* Time breakdown bar */}
                <div className="mb-3">
                  <div className="flex h-[8px] rounded-sm overflow-hidden gap-[1px]">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div
                        key={cat}
                        className="rounded-sm"
                        style={{
                          width: `${(mins / totalMinutes) * 100}%`,
                          backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other,
                        }}
                        title={`${CATEGORY_LABELS[cat] || cat}: ${mins}分`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1.5">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div key={cat} className="flex items-center gap-1.5">
                        <div className="w-[8px] h-[8px] rounded-sm" style={{ backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other }} />
                        <span className="text-[11px] text-[#5f6368]">
                          {CATEGORY_LABELS[cat] || cat} {mins}分
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* App + communication tables */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-[11px] font-medium text-[#5f6368] uppercase tracking-wider mb-1.5">使用アプリ</h3>
                    <table className="w-full text-[12px]">
                      <tbody>
                        {Object.entries(report.app_stats)
                          .sort(([, a], [, b]) => b - a)
                          .slice(0, 5)
                          .map(([app, secs]) => (
                            <tr key={app} className="border-b border-[#f1f3f4] last:border-0">
                              <td className="py-1 text-[#3c4043]">{app}</td>
                              <td className="py-1 text-right text-[#202124] tabular-nums">{formatSeconds(secs)}</td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-medium text-[#5f6368] uppercase tracking-wider mb-1.5">コミュニケーション</h3>
                    <table className="w-full text-[12px]">
                      <tbody>
                        {Object.entries(report.communication_stats).map(([person, count]) => (
                          <tr key={person} className="border-b border-[#f1f3f4] last:border-0">
                            <td className="py-1 text-[#3c4043]">{person}</td>
                            <td className="py-1 text-right text-[#202124] tabular-nums">{count}回</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
