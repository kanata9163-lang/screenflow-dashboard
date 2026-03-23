"use client";

import { useState } from "react";
import { Filter, Grid, List, ZoomIn, X } from "lucide-react";
import { getDemoScreenshots } from "@/lib/demo-data";

const PLACEHOLDER_COLORS = [
  "from-indigo-100 to-indigo-200",
  "from-cyan-100 to-cyan-200",
  "from-emerald-100 to-emerald-200",
  "from-amber-100 to-amber-200",
  "from-purple-100 to-purple-200",
  "from-rose-100 to-rose-200",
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
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Timeline</h1>
          <p className="text-sm text-slate-500 mt-0.5">{filtered.length}枚のスクリーンショット</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            defaultValue={new Date().toISOString().split("T")[0]}
            className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-indigo-100 text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-indigo-100 text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter size={14} className="text-slate-400" />
        <button
          onClick={() => setSelectedApp("")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            !selectedApp
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          すべて
        </button>
        {apps.map((app) => (
          <button
            key={app}
            onClick={() => setSelectedApp(app === selectedApp ? "" : app)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              app === selectedApp
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {app}
          </button>
        ))}
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((ss, idx) => (
            <div
              key={ss.id}
              onClick={() => setModalImage(ss)}
              className="group bg-white rounded-xl border border-slate-200/60 overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${idx * 0.03}s` }}
            >
              {/* Placeholder image */}
              <div className={`w-full h-32 bg-gradient-to-br ${PLACEHOLDER_COLORS[idx % PLACEHOLDER_COLORS.length]} relative`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                  <ZoomIn size={24} className="text-white" />
                </div>
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white font-medium">
                  {ss.app_name}
                </div>
              </div>
              <div className="p-2.5">
                <p className="text-xs font-semibold text-slate-700">{ss.timestamp.split(" ")[1]?.slice(0, 8)}</p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{ss.window_title}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-xl border border-slate-200/60 divide-y divide-slate-100">
          {filtered.map((ss, idx) => (
            <div
              key={ss.id}
              onClick={() => setModalImage(ss)}
              className="flex items-center gap-4 p-3 hover:bg-slate-50 transition-colors cursor-pointer animate-fade-in"
              style={{ animationDelay: `${idx * 0.02}s` }}
            >
              <div className={`w-16 h-10 rounded-lg bg-gradient-to-br ${PLACEHOLDER_COLORS[idx % PLACEHOLDER_COLORS.length]} flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700">{ss.window_title}</p>
                <p className="text-xs text-slate-400">{ss.app_name}</p>
              </div>
              <span className="text-xs text-slate-500 whitespace-nowrap">{ss.timestamp.split(" ")[1]?.slice(0, 8)}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${ss.analyzed ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                {ss.analyzed ? "分析済み" : "未分析"}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalImage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalImage(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            <div className={`w-full h-[60vh] rounded-xl bg-gradient-to-br ${PLACEHOLDER_COLORS[modalImage.id % PLACEHOLDER_COLORS.length]}`} />
            <div className="mt-4 text-center">
              <p className="text-white font-medium">{modalImage.timestamp}</p>
              <p className="text-white/60 text-sm">{modalImage.app_name} — {modalImage.window_title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
