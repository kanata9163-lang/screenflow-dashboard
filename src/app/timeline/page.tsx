"use client";

import { useState } from "react";
import { Grid, List, ZoomIn, X, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { getDemoScreenshots } from "@/lib/demo-data";

const PLACEHOLDER_COLORS = [
  "from-blue-50 to-blue-100",
  "from-green-50 to-green-100",
  "from-yellow-50 to-yellow-100",
  "from-red-50 to-red-100",
  "from-purple-50 to-purple-100",
  "from-teal-50 to-teal-100",
];

export default function TimelinePage() {
  const screenshots = getDemoScreenshots();
  const [selectedApp, setSelectedApp] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [modalImage, setModalImage] = useState<typeof screenshots[0] | null>(null);

  const apps = [...new Set(screenshots.map((s) => s.app_name))];
  const filtered = selectedApp
    ? screenshots.filter((s) => s.app_name === selectedApp)
    : screenshots;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-5">
      {/* GA4 Header */}
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-[20px] font-normal text-[#202124]">タイムライン</h1>
        <div className="flex items-center gap-2 text-[12px] text-[#5f6368]">
          <span>{filtered.length} 枚</span>
        </div>
      </div>
      <p className="text-[13px] text-[#5f6368] mb-4">スクリーンショットの時系列表示</p>

      {/* Controls row */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#dadce0]">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setSelectedApp("")}
            className={`ga-chip ${!selectedApp ? "active" : ""}`}
          >
            すべて
          </button>
          {apps.map((app) => (
            <button
              key={app}
              onClick={() => setSelectedApp(app === selectedApp ? "" : app)}
              className={`ga-chip ${app === selectedApp ? "active" : ""}`}
            >
              {app}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="date"
            defaultValue={new Date().toISOString().split("T")[0]}
            className="h-[32px] px-3 border border-[#dadce0] rounded text-[13px] text-[#3c4043] outline-none focus:border-[#1a73e8]"
          />
          <div className="flex items-center border border-[#dadce0] rounded overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 transition-colors ${viewMode === "grid" ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"}`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 transition-colors ${viewMode === "list" ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((ss, idx) => (
            <div
              key={ss.id}
              onClick={() => setModalImage(ss)}
              className="group ga-card cursor-pointer animate-fade-in"
              style={{ animationDelay: `${idx * 0.02}s` }}
            >
              <div className={`w-full h-[100px] bg-gradient-to-br ${PLACEHOLDER_COLORS[idx % PLACEHOLDER_COLORS.length]} relative`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
                  <ZoomIn size={20} className="text-[#3c4043]" />
                </div>
                <div className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-white/90 rounded text-[10px] text-[#3c4043] font-medium shadow-sm">
                  {ss.app_name}
                </div>
              </div>
              <div className="px-3 py-2">
                <p className="text-[12px] font-medium text-[#202124]">{ss.timestamp.split(" ")[1]?.slice(0, 8)}</p>
                <p className="text-[11px] text-[#5f6368] truncate">{ss.window_title}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="ga-card">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-[#dadce0]">
                <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px] w-16"></th>
                <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">時刻</th>
                <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">アプリ</th>
                <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">ウィンドウ</th>
                <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">状態</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ss, idx) => (
                <tr
                  key={ss.id}
                  onClick={() => setModalImage(ss)}
                  className="border-b border-[#f1f3f4] hover:bg-[#f8f9fa] cursor-pointer transition-colors"
                >
                  <td className="py-1.5 px-3">
                    <div className={`w-12 h-8 rounded bg-gradient-to-br ${PLACEHOLDER_COLORS[idx % PLACEHOLDER_COLORS.length]}`} />
                  </td>
                  <td className="py-1.5 px-3 text-[#202124] whitespace-nowrap">{ss.timestamp.split(" ")[1]?.slice(0, 8)}</td>
                  <td className="py-1.5 px-3 text-[#1a73e8]">{ss.app_name}</td>
                  <td className="py-1.5 px-3 text-[#3c4043] max-w-[300px] truncate">{ss.window_title}</td>
                  <td className="py-1.5 px-3">
                    <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                      ss.analyzed
                        ? "bg-[#e6f4ea] text-[#1e8e3e]"
                        : "bg-[#fef7e0] text-[#e37400]"
                    }`}>
                      {ss.analyzed ? "分析済み" : "未分析"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalImage && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-8" onClick={() => setModalImage(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-10 right-0 p-1.5 text-white/80 hover:text-white"
            >
              <X size={22} />
            </button>
            <div className={`w-full h-[65vh] rounded-lg bg-gradient-to-br ${PLACEHOLDER_COLORS[modalImage.id % PLACEHOLDER_COLORS.length]}`} />
            <div className="mt-3 text-center">
              <p className="text-white text-[14px]">{modalImage.timestamp}</p>
              <p className="text-white/60 text-[12px]">{modalImage.app_name} — {modalImage.window_title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
