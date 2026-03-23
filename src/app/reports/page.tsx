"use client";

import { CheckCircle2, Calendar } from "lucide-react";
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
    <div className="max-w-[960px] mx-auto px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-[20px] font-normal text-[#202124]">日次レポート</h1>
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-[#5f6368]" />
          <span className="text-[13px] text-[#5f6368]">過去7日間</span>
        </div>
      </div>
      <p className="text-[13px] text-[#5f6368] mb-5">日ごとの作業サマリーと詳細分析</p>

      {/* Report cards */}
      <div className="space-y-4">
        {reports.map((report) => {
          const totalMinutes = Object.values(report.time_breakdown).reduce((a, b) => a + b, 0);
          const isToday = report.date === today;
          const dayName = new Date(report.date).toLocaleDateString("ja-JP", { weekday: "short" });

          return (
            <div key={report.id} className={`border rounded-lg ${isToday ? "border-[#1a73e8] ring-1 ring-[#1a73e8]/20" : "border-[#dadce0]"}`}>
              <div className="p-5">
                {/* Date + total */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-[#202124]">
                      {report.date}
                    </span>
                    <span className="text-[13px] text-[#5f6368]">({dayName})</span>
                    {isToday && (
                      <span className="text-[11px] bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded font-medium">TODAY</span>
                    )}
                    <CheckCircle2 size={14} className="text-[#1e8e3e]" />
                  </div>
                  <span className="text-[13px] text-[#5f6368]">
                    合計 {(totalMinutes / 60).toFixed(1)}時間
                  </span>
                </div>

                {/* Summary text */}
                {report.summary && (
                  <p className="text-[13px] text-[#3c4043] mb-4 leading-[1.6]">{report.summary}</p>
                )}

                {/* Color bar */}
                <div className="mb-4">
                  <div className="flex h-[8px] rounded overflow-hidden gap-[1px]">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div
                        key={cat}
                        className="rounded-sm"
                        style={{
                          width: `${(mins / totalMinutes) * 100}%`,
                          backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other,
                          minWidth: "4px",
                        }}
                      />
                    ))}
                  </div>
                  {/* Legend */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                    {Object.entries(report.time_breakdown).map(([cat, mins]) => (
                      <div key={cat} className="flex items-center gap-1.5">
                        <div
                          className="w-2 h-2 rounded-sm flex-shrink-0"
                          style={{ backgroundColor: CATEGORY_COLORS[cat] || CATEGORY_COLORS.other }}
                        />
                        <span className="text-[12px] text-[#5f6368]">
                          {CATEGORY_LABELS[cat] || cat} {mins}分
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Two-column detail */}
                <div className="grid grid-cols-2 gap-6 pt-3 border-t border-[#e8eaed]">
                  {/* App usage */}
                  <div>
                    <h3 className="text-[12px] font-medium text-[#5f6368] mb-2">使用アプリ</h3>
                    <div className="space-y-1.5">
                      {Object.entries(report.app_stats)
                        .sort(([, a], [, b]) => b - a)
                        .slice(0, 5)
                        .map(([app, secs]) => (
                          <div key={app} className="flex items-center justify-between">
                            <span className="text-[13px] text-[#3c4043]">{app}</span>
                            <span className="text-[13px] text-[#202124] tabular-nums font-medium">{formatSeconds(secs)}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Communication */}
                  <div>
                    <h3 className="text-[12px] font-medium text-[#5f6368] mb-2">コミュニケーション</h3>
                    {Object.keys(report.communication_stats).length > 0 ? (
                      <div className="space-y-1.5">
                        {Object.entries(report.communication_stats).map(([person, count]) => (
                          <div key={person} className="flex items-center justify-between">
                            <span className="text-[13px] text-[#3c4043]">{person}</span>
                            <span className="text-[13px] text-[#202124] tabular-nums font-medium">{count}回</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[13px] text-[#80868b]">データなし</p>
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
