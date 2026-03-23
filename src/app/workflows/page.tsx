"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, CheckCircle2, Repeat, Sparkles, FileText } from "lucide-react";
import { getDemoWorkflows } from "@/lib/demo-data";

export default function WorkflowsPage() {
  const workflows = getDemoWorkflows();
  const [expandedId, setExpandedId] = useState<number | null>(1);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-5">
      {/* GA4 Header */}
      <h1 className="text-[20px] font-normal text-[#202124] mb-1">ワークフロー分析</h1>
      <p className="text-[13px] text-[#5f6368] mb-6">AIが検出した繰り返し作業パターン</p>

      {/* Summary chips */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#dadce0]">
        <div className="ga-chip active">{workflows.length} パターン検出</div>
        <div className="ga-chip">{workflows.reduce((a, w) => a + w.frequency, 0)} 回合計実行</div>
      </div>

      {/* Workflow list */}
      <div className="space-y-3">
        {workflows.map((wf) => (
          <div key={wf.id} className="ga-card">
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-[#f8f9fa] transition-colors"
              onClick={() => setExpandedId(expandedId === wf.id ? null : wf.id)}
            >
              {expandedId === wf.id ? (
                <ChevronDown size={18} className="text-[#5f6368] flex-shrink-0" />
              ) : (
                <ChevronRight size={18} className="text-[#5f6368] flex-shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-[14px] font-medium text-[#202124]">{wf.name}</h3>
                  <CheckCircle2 size={16} className="text-[#1e8e3e] flex-shrink-0" />
                </div>
                <p className="text-[12px] text-[#5f6368] mt-0.5">{wf.description}</p>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[12px] text-[#5f6368]">
                    <Repeat size={12} />
                    <span>{wf.frequency}回検出</span>
                  </div>
                  <div className="text-[11px] text-[#80868b]">{wf.steps.length} ステップ</div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="h-[32px] px-3 bg-white border border-[#dadce0] rounded text-[13px] text-[#1a73e8] font-medium hover:bg-[#f8f9fa] transition-colors flex items-center gap-1"
                >
                  <Sparkles size={14} />
                  マニュアル生成
                </button>
              </div>
            </div>

            {/* Steps */}
            {expandedId === wf.id && (
              <div className="border-t border-[#e8eaed] bg-[#f8f9fa] px-6 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={14} className="text-[#5f6368]" />
                  <span className="text-[12px] font-medium text-[#5f6368]">ステップ</span>
                </div>

                <div className="relative ml-4">
                  {/* Vertical line */}
                  <div className="absolute left-[11px] top-1 bottom-1 w-[2px] bg-[#dadce0]" />

                  <div className="space-y-3">
                    {wf.steps.map((step, i) => (
                      <div key={i} className="flex items-center gap-3 relative animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-[#4285f4] flex items-center justify-center text-[11px] font-medium text-[#4285f4] flex-shrink-0 z-10">
                          {step.order}
                        </div>
                        <div className="bg-white rounded border border-[#dadce0] px-3 py-2 flex-1 text-[13px] text-[#202124]">
                          {step.action}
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
    </div>
  );
}
