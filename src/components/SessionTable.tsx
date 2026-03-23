"use client";

import type { WorkSession } from "@/lib/types";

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

interface SessionTableProps {
  sessions: WorkSession[];
}

export function SessionTable({ sessions }: SessionTableProps) {
  if (!sessions.length) {
    return (
      <div className="text-center py-8 text-[#5f6368] text-[14px]">
        データがありません
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[13px]">
        <thead>
          <tr className="border-b border-[#dadce0]">
            <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">時間</th>
            <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">カテゴリ</th>
            <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">アプリ</th>
            <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">内容</th>
            <th className="text-left py-2 px-3 font-medium text-[#5f6368] text-[12px]">相手</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session, idx) => {
            const startTime = session.start_time.split(" ")[1]?.slice(0, 5) || "";
            const endTime = session.end_time.split(" ")[1]?.slice(0, 5) || "";

            return (
              <tr key={session.id} className="border-b border-[#f1f3f4] hover:bg-[#f8f9fa] transition-colors">
                <td className="py-2 px-3 whitespace-nowrap text-[#202124]">
                  {startTime} — {endTime}
                </td>
                <td className="py-2 px-3 text-[#202124]">
                  {CATEGORY_LABELS[session.category] || session.category}
                </td>
                <td className="py-2 px-3 text-[#1a73e8]">{session.app_name}</td>
                <td className="py-2 px-3 text-[#3c4043] max-w-[300px] truncate">{session.description || "—"}</td>
                <td className="py-2 px-3 text-[#202124]">
                  {session.communication_with || "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
