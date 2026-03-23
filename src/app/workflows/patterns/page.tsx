"use client";

import { CheckCircle2, TrendingUp, ArrowRight } from "lucide-react";
import { getDemoWorkflows } from "@/lib/demo-data";

export default function PatternsPage() {
  const workflows = getDemoWorkflows();

  // パターン検出のデモデータ
  const patterns = [
    {
      id: 1,
      name: "朝のSlack → メール → Notion",
      apps: ["Slack", "Mail", "Notion"],
      frequency: 22,
      avgDuration: "15分",
      confidence: 95,
      firstSeen: "2026-03-12",
    },
    {
      id: 2,
      name: "GitHub PR → VS Code → Terminal テスト",
      apps: ["Chrome", "VS Code", "Terminal"],
      frequency: 18,
      avgDuration: "45分",
      confidence: 88,
      firstSeen: "2026-03-14",
    },
    {
      id: 3,
      name: "Zoom → Notion メモ → Slack 共有",
      apps: ["Zoom", "Notion", "Slack"],
      frequency: 12,
      avgDuration: "65分",
      confidence: 82,
      firstSeen: "2026-03-15",
    },
    {
      id: 4,
      name: "Figma デザイン → VS Code 実装",
      apps: ["Figma", "VS Code"],
      frequency: 8,
      avgDuration: "90分",
      confidence: 76,
      firstSeen: "2026-03-18",
    },
  ];

  return (
    <div className="max-w-[960px] mx-auto px-6 py-6">
      <h1 className="text-[20px] font-normal text-[#202124] mb-1">パターン検出</h1>
      <p className="text-[13px] text-[#5f6368] mb-6">AIが自動検出した作業の繰り返しパターン</p>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">検出パターン数</span>
          <p className="text-[28px] text-[#202124] mt-1">{patterns.length}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">合計検出回数</span>
          <p className="text-[28px] text-[#202124] mt-1">{patterns.reduce((a, p) => a + p.frequency, 0)}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">平均信頼度</span>
          <p className="text-[28px] text-[#202124] mt-1">
            {Math.round(patterns.reduce((a, p) => a + p.confidence, 0) / patterns.length)}%
          </p>
        </div>
      </div>

      {/* Pattern list */}
      <div className="border border-[#dadce0] rounded-lg">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-[#5f6368]" />
            <h2 className="text-[14px] font-medium text-[#202124]">検出されたパターン</h2>
            <CheckCircle2 size={14} className="text-[#1e8e3e]" />
          </div>
        </div>

        <div className="divide-y divide-[#e8eaed]">
          {patterns.map((pattern) => (
            <div key={pattern.id} className="px-4 py-4 hover:bg-[#f8f9fa] transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-[14px] font-medium text-[#202124]">{pattern.name}</h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {pattern.apps.map((app, i) => (
                      <span key={i} className="flex items-center gap-1">
                        <span className="text-[12px] bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded">{app}</span>
                        {i < pattern.apps.length - 1 && <ArrowRight size={10} className="text-[#80868b]" />}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="text-[13px] font-medium text-[#202124]">{pattern.frequency}回</div>
                  <div className="text-[11px] text-[#5f6368]">検出</div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-[12px] text-[#5f6368]">
                <span>平均所要時間: {pattern.avgDuration}</span>
                <span>信頼度: <span className="font-medium text-[#1e8e3e]">{pattern.confidence}%</span></span>
                <span>初検出: {pattern.firstSeen}</span>
              </div>

              {/* Confidence bar */}
              <div className="mt-2">
                <div className="w-full h-[4px] bg-[#e8eaed] rounded overflow-hidden">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${pattern.confidence}%`,
                      backgroundColor: pattern.confidence >= 85 ? "#1e8e3e" : pattern.confidence >= 70 ? "#f9ab00" : "#ea4335",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
