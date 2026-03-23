"use client";

import { CheckCircle2, MessageSquare, Users } from "lucide-react";

const CONTACTS = [
  { name: "田中", total: 42, slack: 28, zoom: 8, email: 6, lastContact: "2026-03-23 15:30", topics: ["デザインレビュー", "API設計"] },
  { name: "佐藤", total: 31, slack: 18, zoom: 10, email: 3, lastContact: "2026-03-23 14:15", topics: ["スプリント計画", "バグ修正"] },
  { name: "山田", total: 18, slack: 12, zoom: 4, email: 2, lastContact: "2026-03-23 11:00", topics: ["インフラ", "デプロイ"] },
  { name: "鈴木", total: 14, slack: 10, zoom: 2, email: 2, lastContact: "2026-03-22 17:45", topics: ["マーケティング"] },
  { name: "高橋", total: 8, slack: 5, zoom: 3, email: 0, lastContact: "2026-03-22 16:00", topics: ["採用"] },
  { name: "伊藤", total: 5, slack: 3, zoom: 1, email: 1, lastContact: "2026-03-21 10:30", topics: ["経費精算"] },
];

const CHANNEL_COLORS = {
  slack: "#4285f4",
  zoom: "#34a853",
  email: "#f9ab00",
};

export default function CommunicationPage() {
  const totalInteractions = CONTACTS.reduce((a, c) => a + c.total, 0);

  return (
    <div className="max-w-[960px] mx-auto px-6 py-6">
      <h1 className="text-[20px] font-normal text-[#202124] mb-1">コミュニケーション</h1>
      <p className="text-[13px] text-[#5f6368] mb-6">やり取りした相手とチャンネルの分析</p>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">やり取りした相手</span>
          <p className="text-[28px] text-[#202124] mt-1">{CONTACTS.length}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">合計やり取り回数</span>
          <p className="text-[28px] text-[#202124] mt-1">{totalInteractions}</p>
        </div>
        <div className="border border-[#dadce0] rounded-lg p-4">
          <span className="text-[12px] text-[#1a73e8]">最もやり取りした相手</span>
          <p className="text-[28px] text-[#202124] mt-1">{CONTACTS[0].name}</p>
        </div>
      </div>

      {/* Channel breakdown */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="border border-[#dadce0] rounded-lg">
          <div className="px-4 py-3 border-b border-[#e8eaed]">
            <div className="flex items-center gap-2">
              <h2 className="text-[14px] font-medium text-[#202124]">チャンネル別</h2>
              <CheckCircle2 size={14} className="text-[#1e8e3e]" />
            </div>
          </div>
          <div className="p-4">
            {(["slack", "zoom", "email"] as const).map((ch) => {
              const total = CONTACTS.reduce((a, c) => a + c[ch], 0);
              const label = ch === "slack" ? "Slack" : ch === "zoom" ? "Zoom" : "メール";
              return (
                <div key={ch} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: CHANNEL_COLORS[ch] }} />
                    <span className="text-[13px] text-[#3c4043]">{label}</span>
                  </div>
                  <span className="text-[13px] font-medium text-[#202124] tabular-nums">{total}回</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border border-[#dadce0] rounded-lg">
          <div className="px-4 py-3 border-b border-[#e8eaed]">
            <div className="flex items-center gap-2">
              <h2 className="text-[14px] font-medium text-[#202124]">トピック</h2>
              <CheckCircle2 size={14} className="text-[#1e8e3e]" />
            </div>
          </div>
          <div className="p-4">
            {[...new Set(CONTACTS.flatMap((c) => c.topics))].map((topic, i) => (
              <div key={i} className="inline-block mr-2 mb-2">
                <span className="text-[12px] bg-[#e8f0fe] text-[#1a73e8] px-2.5 py-1 rounded-full">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact detail table */}
      <div className="border border-[#dadce0] rounded-lg">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-[#5f6368]" />
            <h2 className="text-[14px] font-medium text-[#202124]">連絡先別詳細</h2>
            <CheckCircle2 size={14} className="text-[#1e8e3e]" />
          </div>
        </div>

        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-[#dadce0] bg-[#f8f9fa]">
              <th className="text-left py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">名前</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">合計</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">Slack</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">Zoom</th>
              <th className="text-right py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">メール</th>
              <th className="text-left py-2.5 px-4 font-medium text-[#5f6368] text-[12px]">最終連絡</th>
            </tr>
          </thead>
          <tbody>
            {CONTACTS.map((contact, i) => (
              <tr key={i} className="border-b border-[#f1f3f4] last:border-0 hover:bg-[#f8f9fa] transition-colors">
                <td className="py-2.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center text-[12px] font-medium flex-shrink-0">
                      {contact.name[0]}
                    </div>
                    <span className="text-[#202124] font-medium">{contact.name}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums font-medium">{contact.total}</td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums">{contact.slack}</td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums">{contact.zoom}</td>
                <td className="py-2.5 px-4 text-right text-[#202124] tabular-nums">{contact.email}</td>
                <td className="py-2.5 px-4 text-[#5f6368] whitespace-nowrap">{contact.lastContact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
