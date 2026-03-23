"use client";

import { HardDrive, Database, Clock, Image, Trash2, Shield, Key, Download, CheckCircle2 } from "lucide-react";
import { getDemoStorageStats } from "@/lib/demo-data";

export default function SettingsPage() {
  const stats = getDemoStorageStats();
  const usagePercent = Math.min((stats.total_size_mb / 1024) * 100, 100);

  return (
    <div className="max-w-[800px] mx-auto px-6 py-5">
      <h1 className="text-[20px] font-normal text-[#202124] mb-1">設定</h1>
      <p className="text-[13px] text-[#5f6368] mb-6">ストレージ・キャプチャ・連携設定</p>

      {/* Storage */}
      <div className="ga-card mb-4">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <HardDrive size={16} className="text-[#5f6368]" />
            <h2 className="text-[14px] font-medium text-[#202124]">ストレージ</h2>
            <CheckCircle2 size={16} className="text-[#1e8e3e]" />
          </div>
          <p className="text-[12px] text-[#5f6368] mt-0.5 ml-6">{stats.total_size_mb} MB / 1,024 MB 使用中</p>
        </div>

        <div className="px-4 py-3">
          {/* Progress bar */}
          <div className="mb-4">
            <div className="h-[6px] bg-[#e8eaed] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4285f4] rounded-full transition-all duration-700"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <div className="flex justify-between mt-1 text-[11px] text-[#80868b]">
              <span>{stats.total_size_mb} MB 使用</span>
              <span>{(1024 - stats.total_size_mb).toFixed(0)} MB 空き</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Image, label: "画像数", value: stats.total_files.toLocaleString() },
              { icon: Database, label: "DB サイズ", value: `${stats.db_size_mb} MB` },
              { icon: Clock, label: "記録日数", value: `${stats.days}日` },
              { icon: Image, label: "未分析", value: `${stats.unanalyzed}枚` },
            ].map((item, i) => (
              <div key={i} className="bg-[#f8f9fa] rounded px-3 py-2">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <item.icon size={12} className="text-[#80868b]" />
                  <span className="text-[11px] text-[#5f6368]">{item.label}</span>
                </div>
                <p className="text-[18px] text-[#202124]">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-4 pt-3 border-t border-[#e8eaed]">
            <button className="h-[32px] px-3 border border-[#dadce0] rounded text-[13px] text-[#d93025] hover:bg-[#fce8e6] transition-colors flex items-center gap-1.5">
              <Trash2 size={14} />
              古いデータを削除
            </button>
            <button className="h-[32px] px-3 border border-[#dadce0] rounded text-[13px] text-[#3c4043] hover:bg-[#f1f3f4] transition-colors flex items-center gap-1.5">
              <Download size={14} />
              エクスポート
            </button>
          </div>
        </div>
      </div>

      {/* Capture Settings */}
      <div className="ga-card mb-4">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <h2 className="text-[14px] font-medium text-[#202124]">キャプチャ設定</h2>
        </div>
        <div className="divide-y divide-[#e8eaed]">
          {[
            { label: "撮影間隔", desc: "スクリーンショットの撮影頻度", value: "5秒" },
            { label: "JPEG 品質", desc: "画像の圧縮品質", value: "70%" },
            { label: "保持期間", desc: "自動削除までの日数", value: "30日" },
            { label: "AI分析間隔", desc: "バッチ分析の実行頻度", value: "5分" },
          ].map((setting, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-[13px] text-[#202124]">{setting.label}</p>
                <p className="text-[11px] text-[#80868b]">{setting.desc}</p>
              </div>
              <span className="text-[13px] text-[#202124] bg-[#f8f9fa] px-2.5 py-1 rounded">{setting.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* API Keys */}
      <div className="ga-card mb-4">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <div className="flex items-center gap-2">
            <Key size={16} className="text-[#5f6368]" />
            <h2 className="text-[14px] font-medium text-[#202124]">API Keys</h2>
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between py-2 px-3 bg-[#f8f9fa] rounded">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-[#1e8e3e]" />
              <span className="text-[13px] text-[#3c4043]">Anthropic API Key</span>
            </div>
            <span className="text-[11px] bg-[#e6f4ea] text-[#1e8e3e] px-2 py-0.5 rounded font-medium">設定済み</span>
          </div>
          <p className="text-[11px] text-[#80868b] mt-2 ml-1">
            環境変数 <code className="bg-[#f1f3f4] px-1 py-0.5 rounded text-[10px]">ANTHROPIC_API_KEY</code> で設定
          </p>
        </div>
      </div>

      {/* Agent Setup */}
      <div className="ga-card">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <h2 className="text-[14px] font-medium text-[#202124]">ローカルエージェント</h2>
          <p className="text-[12px] text-[#5f6368] mt-0.5">各デバイスでスクリーンキャプチャを実行するエージェント</p>
        </div>
        <div className="px-4 py-3">
          <div className="bg-[#202124] rounded px-4 py-3 font-mono text-[12px] text-[#e8eaed] space-y-0.5 leading-relaxed">
            <p className="text-[#34a853]"># セットアップ</p>
            <p>cd screenflow && bash install.sh</p>
            <p className="mt-2 text-[#34a853]"># 起動</p>
            <p>python3 main.py</p>
            <p className="mt-2 text-[#34a853]"># 自動起動 (macOS)</p>
            <p>launchctl load ~/Library/LaunchAgents/com.screenflow.logger.plist</p>
          </div>
        </div>
      </div>
    </div>
  );
}
