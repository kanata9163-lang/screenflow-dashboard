"use client";

import type { WorkSession } from "@/lib/types";
import { Code, Video, Mail, MessageSquare, Search, FileText, Palette, MoreHorizontal } from "lucide-react";

const CATEGORY_CONFIG: Record<string, { label: string; icon: any; bg: string; text: string }> = {
  coding: { label: "コーディング", icon: Code, bg: "bg-indigo-50", text: "text-indigo-700" },
  meeting: { label: "会議", icon: Video, bg: "bg-purple-50", text: "text-purple-700" },
  email: { label: "メール", icon: Mail, bg: "bg-amber-50", text: "text-amber-700" },
  chat: { label: "チャット", icon: MessageSquare, bg: "bg-cyan-50", text: "text-cyan-700" },
  research: { label: "調査", icon: Search, bg: "bg-emerald-50", text: "text-emerald-700" },
  document: { label: "ドキュメント", icon: FileText, bg: "bg-pink-50", text: "text-pink-700" },
  design: { label: "デザイン", icon: Palette, bg: "bg-orange-50", text: "text-orange-700" },
  other: { label: "その他", icon: MoreHorizontal, bg: "bg-slate-50", text: "text-slate-700" },
};

interface SessionTableProps {
  sessions: WorkSession[];
}

export function SessionTable({ sessions }: SessionTableProps) {
  if (!sessions.length) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p>作業セッションはまだ記録されていません</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">時間</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">カテゴリ</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">アプリ</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">内容</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">相手</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session, idx) => {
            const cat = CATEGORY_CONFIG[session.category] || CATEGORY_CONFIG.other;
            const Icon = cat.icon;
            const startTime = session.start_time.split(" ")[1]?.slice(0, 5) || "";
            const endTime = session.end_time.split(" ")[1]?.slice(0, 5) || "";

            return (
              <tr
                key={session.id}
                className={`border-b border-slate-50 hover:bg-slate-50/80 transition-colors animate-fade-in`}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <td className="py-3 px-4">
                  <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                    {startTime} — {endTime}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cat.bg} ${cat.text}`}>
                    <Icon size={12} />
                    {cat.label}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-slate-600">{session.app_name}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-slate-600 max-w-xs truncate block">{session.description || "—"}</span>
                </td>
                <td className="py-3 px-4">
                  {session.communication_with ? (
                    <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                      {session.communication_with}
                    </span>
                  ) : (
                    <span className="text-slate-300">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
