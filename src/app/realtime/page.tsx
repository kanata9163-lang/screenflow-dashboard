"use client";

import { useState, useEffect } from "react";
import { Activity, Monitor, Clock, Zap } from "lucide-react";

export default function RealtimePage() {
  const [currentApp, setCurrentApp] = useState("VS Code");
  const [currentWindow, setCurrentWindow] = useState("dashboard/src/app/page.tsx — ScreenFlow");
  const [seconds, setSeconds] = useState(0);
  const [recentApps, setRecentApps] = useState([
    { app: "VS Code", window: "page.tsx — ScreenFlow", time: "09:15:30", ago: "5秒前" },
    { app: "Chrome", window: "Google Analytics — Dashboard", time: "09:15:25", ago: "10秒前" },
    { app: "VS Code", window: "globals.css — ScreenFlow", time: "09:15:20", ago: "15秒前" },
    { app: "Terminal", window: "~/projects/screenflow", time: "09:15:15", ago: "20秒前" },
    { app: "Slack", window: "#general — Slack", time: "09:15:10", ago: "25秒前" },
    { app: "VS Code", window: "Charts.tsx — ScreenFlow", time: "09:15:05", ago: "30秒前" },
    { app: "Chrome", window: "Recharts Documentation", time: "09:15:00", ago: "35秒前" },
    { app: "VS Code", window: "Sidebar.tsx — ScreenFlow", time: "09:14:55", ago: "40秒前" },
  ]);

  // Simulate live counter
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const liveMinutes = Math.floor(seconds / 60);
  const liveSecs = seconds % 60;

  return (
    <div className="max-w-[960px] mx-auto px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <h1 className="text-[20px] font-normal text-[#202124]">リアルタイムの概要</h1>
          <div className="flex items-center gap-1.5 bg-[#e6f4ea] text-[#1e8e3e] px-2.5 py-1 rounded-full text-[12px] font-medium">
            <div className="w-2 h-2 rounded-full bg-[#1e8e3e] animate-pulse" />
            LIVE
          </div>
        </div>
      </div>
      <p className="text-[13px] text-[#5f6368] mb-6">現在のキャプチャ状況をリアルタイムで表示</p>

      {/* Live stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border border-[#dadce0] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Monitor size={16} className="text-[#1a73e8]" />
            <span className="text-[12px] text-[#5f6368]">現在のアプリ</span>
          </div>
          <p className="text-[20px] text-[#202124]">{currentApp}</p>
          <p className="text-[12px] text-[#5f6368] mt-1 truncate">{currentWindow}</p>
        </div>

        <div className="border border-[#dadce0] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-[#1a73e8]" />
            <span className="text-[12px] text-[#5f6368]">セッション経過</span>
          </div>
          <p className="text-[20px] text-[#202124] tabular-nums">
            {String(liveMinutes).padStart(2, "0")}:{String(liveSecs).padStart(2, "0")}
          </p>
          <p className="text-[12px] text-[#5f6368] mt-1">このページを開いてから</p>
        </div>

        <div className="border border-[#dadce0] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-[#1a73e8]" />
            <span className="text-[12px] text-[#5f6368]">キャプチャ間隔</span>
          </div>
          <p className="text-[20px] text-[#202124]">5秒</p>
          <p className="text-[12px] text-[#1e8e3e] mt-1">● 正常稼働中</p>
        </div>
      </div>

      {/* Recent captures */}
      <div className="border border-[#dadce0] rounded-lg">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-[#5f6368]" />
            <h2 className="text-[14px] font-medium text-[#202124]">最近のキャプチャ</h2>
          </div>
          <p className="text-[12px] text-[#5f6368] mt-0.5 ml-6">直近のスクリーンショット記録</p>
        </div>

        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[#e8eaed] bg-[#f8f9fa]">
              <th className="text-left py-2 px-4 font-medium text-[#5f6368] text-[12px]">時刻</th>
              <th className="text-left py-2 px-4 font-medium text-[#5f6368] text-[12px]">アプリ</th>
              <th className="text-left py-2 px-4 font-medium text-[#5f6368] text-[12px]">ウィンドウ</th>
              <th className="text-right py-2 px-4 font-medium text-[#5f6368] text-[12px]">経過</th>
            </tr>
          </thead>
          <tbody>
            {recentApps.map((item, i) => (
              <tr key={i} className="border-b border-[#f1f3f4] last:border-0 hover:bg-[#f8f9fa] transition-colors">
                <td className="py-2.5 px-4 text-[#202124] tabular-nums whitespace-nowrap">{item.time}</td>
                <td className="py-2.5 px-4 text-[#1a73e8] font-medium">{item.app}</td>
                <td className="py-2.5 px-4 text-[#3c4043] max-w-[350px] truncate">{item.window}</td>
                <td className="py-2.5 px-4 text-[#5f6368] text-right whitespace-nowrap">{item.ago}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
