"use client";

import { HardDrive, Database, Clock, Image, Trash2, Shield, Key, Download } from "lucide-react";
import { getDemoStorageStats } from "@/lib/demo-data";

export default function SettingsPage() {
  const stats = getDemoStorageStats();

  const usagePercent = Math.min((stats.total_size_mb / 1024) * 100, 100);

  return (
    <div className="space-y-6 max-w-[1000px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">設定・ストレージ管理</p>
      </div>

      {/* Storage Overview */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <HardDrive size={18} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">ストレージ</h2>
            <p className="text-xs text-slate-400">{stats.total_size_mb} MB / 1,024 MB 使用中</p>
          </div>
        </div>

        {/* Usage bar */}
        <div className="mb-6">
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-1000"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-slate-400">
            <span>{stats.total_size_mb} MB 使用</span>
            <span>{(1024 - stats.total_size_mb).toFixed(1)} MB 空き</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Image size={14} className="text-slate-400" />
              <span className="text-xs text-slate-500">画像数</span>
            </div>
            <p className="text-xl font-bold text-slate-800">{stats.total_files.toLocaleString()}</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Database size={14} className="text-slate-400" />
              <span className="text-xs text-slate-500">DB サイズ</span>
            </div>
            <p className="text-xl font-bold text-slate-800">{stats.db_size_mb} MB</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={14} className="text-slate-400" />
              <span className="text-xs text-slate-500">記録日数</span>
            </div>
            <p className="text-xl font-bold text-slate-800">{stats.days}日</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-amber-600 font-medium">未分析</span>
            </div>
            <p className="text-xl font-bold text-amber-700">{stats.unanalyzed}枚</p>
          </div>
        </div>

        <div className="flex gap-3 mt-5 pt-5 border-t border-slate-100">
          <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors">
            <Trash2 size={15} />
            古いデータを削除
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-100 transition-colors">
            <Download size={15} />
            データエクスポート
          </button>
        </div>
      </div>

      {/* Capture Settings */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">キャプチャ設定</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-slate-50">
            <div>
              <p className="text-sm font-medium text-slate-700">撮影間隔</p>
              <p className="text-xs text-slate-400 mt-0.5">スクリーンショットの撮影頻度</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">5秒</span>
            </div>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-50">
            <div>
              <p className="text-sm font-medium text-slate-700">JPEG 品質</p>
              <p className="text-xs text-slate-400 mt-0.5">画像の圧縮品質（低いほどファイルサイズ小）</p>
            </div>
            <span className="text-sm font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">70%</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-50">
            <div>
              <p className="text-sm font-medium text-slate-700">保持期間</p>
              <p className="text-xs text-slate-400 mt-0.5">この期間を超えたスクリーンショットは自動削除</p>
            </div>
            <span className="text-sm font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">30日</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-50">
            <div>
              <p className="text-sm font-medium text-slate-700">AI分析間隔</p>
              <p className="text-xs text-slate-400 mt-0.5">バッチ分析の実行頻度</p>
            </div>
            <span className="text-sm font-semibold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">5分</span>
          </div>
        </div>
      </div>

      {/* API Key */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Key size={18} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">API Keys</h2>
            <p className="text-xs text-slate-400">外部サービスとの連携設定</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-emerald-500" />
              <span className="text-sm text-slate-700">Anthropic API Key</span>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">設定済み</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          環境変数 <code className="bg-slate-100 px-1 py-0.5 rounded text-[11px]">ANTHROPIC_API_KEY</code> で設定してください
        </p>
      </div>

      {/* Agent Setup */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">ローカルエージェント設定</h2>
        <p className="text-sm text-slate-600 mb-4">
          スクリーンキャプチャを行うには、各デバイスでローカルエージェントを起動してください。
        </p>
        <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm text-slate-300 space-y-1">
          <p className="text-emerald-400"># セットアップ</p>
          <p>cd screenflow && bash install.sh</p>
          <p></p>
          <p className="text-emerald-400"># 起動</p>
          <p>python3 main.py</p>
          <p></p>
          <p className="text-emerald-400"># 自動起動 (macOS)</p>
          <p>launchctl load ~/Library/LaunchAgents/com.screenflow.logger.plist</p>
        </div>
      </div>
    </div>
  );
}
