"use client";

import { useState } from "react";
import { GitBranch, Play, FileText, ChevronDown, ChevronUp, Repeat, Sparkles } from "lucide-react";
import { getDemoWorkflows } from "@/lib/demo-data";

export default function WorkflowsPage() {
  const workflows = getDemoWorkflows();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Workflows</h1>
          <p className="text-sm text-slate-500 mt-0.5">AIが検出した繰り返し作業パターン</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
          <GitBranch size={14} />
          <span>{workflows.length} ワークフロー</span>
        </div>
      </div>

      {/* Workflow Cards */}
      <div className="space-y-4">
        {workflows.map((wf, idx) => (
          <div
            key={wf.id}
            className="bg-white rounded-xl border border-slate-200/60 overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* Header */}
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <GitBranch size={20} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">{wf.name}</h2>
                    <p className="text-sm text-slate-500 mt-0.5">{wf.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-medium">
                        <Repeat size={11} />
                        {wf.frequency}回検出
                      </span>
                      <span className="text-xs text-slate-400">
                        {wf.steps.length} ステップ
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-medium rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-sm">
                    <Sparkles size={14} />
                    マニュアル生成
                  </button>
                  <button
                    onClick={() => setExpandedId(expandedId === wf.id ? null : wf.id)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {expandedId === wf.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Steps (expanded) */}
            {expandedId === wf.id && (
              <div className="border-t border-slate-100 bg-slate-50/50 p-5">
                <h3 className="text-sm font-semibold text-slate-600 mb-4">ステップ</h3>
                <div className="relative">
                  {/* Vertical line */}
                  <div className="absolute left-5 top-3 bottom-3 w-0.5 bg-indigo-200" />

                  <div className="space-y-4">
                    {wf.steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-4 relative animate-slide-in" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="w-10 h-10 rounded-full bg-white border-2 border-indigo-400 flex items-center justify-center text-sm font-bold text-indigo-600 flex-shrink-0 z-10">
                          {step.order}
                        </div>
                        <div className="bg-white rounded-lg border border-slate-200 p-3 flex-1 shadow-sm">
                          <div className="flex items-center gap-2">
                            <Play size={12} className="text-indigo-500" />
                            <span className="text-sm font-medium text-slate-700">{step.action}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {workflows.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <GitBranch size={28} className="text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-600">ワークフローはまだ検出されていません</h3>
          <p className="text-sm text-slate-400 mt-1">AI分析を実行すると、繰り返しパターンが自動で検出されます</p>
        </div>
      )}
    </div>
  );
}
