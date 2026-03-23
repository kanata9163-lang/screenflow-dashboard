"use client";

import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  active?: boolean;
  onClick?: () => void;
}

/**
 * GA4-style metric card — clickable header metric
 */
export function MetricCard({ label, value, sublabel, active = false, onClick }: MetricCardProps) {
  return (
    <button
      onClick={onClick}
      className={`text-left px-4 py-3 border-b-2 transition-colors cursor-pointer ${
        active
          ? "border-[#1a73e8]"
          : "border-transparent hover:border-[#dadce0]"
      }`}
    >
      <div className="flex items-center gap-1 mb-1">
        <span className={`text-[12px] font-medium ${active ? "text-[#1a73e8]" : "text-[#1a73e8]"}`}>
          {label}
        </span>
        {sublabel && (
          <span className="text-[11px] text-[#80868b]"> ⓘ</span>
        )}
      </div>
      <div className="ga-metric">{typeof value === "number" ? value.toLocaleString() : value}</div>
    </button>
  );
}

/**
 * GA4-style data card with checkmark and title
 */
interface DataCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footerLink?: string;
  footerHref?: string;
  className?: string;
}

export function DataCard({ title, subtitle, children, footerLink, footerHref, className = "" }: DataCardProps) {
  return (
    <div className={`ga-card ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between px-4 pt-4 pb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[14px] font-medium text-[#202124]">{title}</h3>
            <CheckCircle2 size={16} className="text-[#1e8e3e]" />
          </div>
          {subtitle && (
            <p className="text-[12px] text-[#5f6368] mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        {children}
      </div>

      {/* Footer link */}
      {footerLink && (
        <div className="px-4 py-2 border-t border-[#e8eaed]">
          <a href={footerHref || "#"} className="ga-link flex items-center gap-1">
            {footerLink}
            <ChevronRight size={12} />
          </a>
        </div>
      )}
    </div>
  );
}

/**
 * GA4-style simple table
 */
interface TableRow {
  label: string;
  value: string | number;
  bar?: number; // 0-100 percentage for bar
}

interface DataTableProps {
  headers: [string, string];
  rows: TableRow[];
}

export function DataTable({ headers, rows }: DataTableProps) {
  const maxVal = Math.max(...rows.map((r) => (typeof r.value === "number" ? r.value : 0)));

  return (
    <table className="w-full text-[13px]">
      <thead>
        <tr className="border-b border-[#e8eaed]">
          <th className="text-left font-normal text-[#5f6368] py-2 pr-2">{headers[0]}</th>
          <th className="text-right font-normal text-[#5f6368] py-2 pl-2">{headers[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-[#f1f3f4] last:border-0 hover:bg-[#f8f9fa]">
            <td className="py-2 pr-2">
              <div className="flex items-center gap-2">
                {row.bar !== undefined && (
                  <div className="w-[60px] h-[8px] bg-[#e8eaed] rounded-sm overflow-hidden flex-shrink-0">
                    <div
                      className="h-full bg-[#4285f4] rounded-sm"
                      style={{ width: `${maxVal > 0 ? (typeof row.value === "number" ? row.value : 0) / maxVal * 100 : 0}%` }}
                    />
                  </div>
                )}
                <span className="text-[#202124]">{row.label}</span>
              </div>
            </td>
            <td className="py-2 pl-2 text-right text-[#202124] font-medium tabular-nums">
              {typeof row.value === "number" ? row.value.toLocaleString() : row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
