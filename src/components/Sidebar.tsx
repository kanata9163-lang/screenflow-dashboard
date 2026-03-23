"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  BarChart3,
  TrendingUp,
  Clock,
  Users,
  Monitor,
  Activity,
  Globe,
  GitBranch,
  FileText,
  Settings,
  ChevronDown,
  ChevronRight,
  Zap,
  Search,
  Heart,
} from "lucide-react";

interface NavItem {
  href?: string;
  label: string;
  icon?: any;
  children?: NavItem[];
}

const navStructure: NavItem[] = [
  { href: "/", label: "レポートのスナップショット", icon: Home },
  { href: "/realtime", label: "リアルタイムの概要", icon: Activity },
  {
    label: "ワークフロー分析",
    icon: GitBranch,
    children: [
      { href: "/workflows", label: "概要" },
      { href: "/workflows/patterns", label: "パターン検出" },
    ],
  },
  {
    label: "作業分析",
    icon: BarChart3,
    children: [
      { href: "/timeline", label: "タイムライン" },
      { href: "/reports", label: "日次レポート" },
    ],
  },
  {
    label: "ユーザー",
    icon: Users,
    children: [
      { href: "/users/apps", label: "アプリ使用状況" },
      { href: "/users/communication", label: "コミュニケーション" },
    ],
  },
];

const bottomNav: NavItem[] = [
  { href: "/settings", label: "設定", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "ワークフロー分析": true,
    "作業分析": true,
    "ユーザー": false,
  });
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const toggleSection = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {/* GA4 icon sidebar (leftmost strip) */}
      <aside className="fixed top-0 left-0 h-full w-[56px] bg-white border-r border-[#dadce0] z-50 flex flex-col items-center py-2">
        {/* Logo */}
        <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4 cursor-pointer hover:bg-[#f1f3f4] transition-colors">
          <Monitor size={22} className="text-[#1a73e8]" />
        </div>

        {/* Icon buttons */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-colors ${
            !collapsed ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
          }`}
          title="レポート"
        >
          <BarChart3 size={20} />
        </button>
        <Link
          href="/"
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-colors ${
            pathname === "/" ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
          }`}
          title="ホーム"
        >
          <Home size={20} />
        </Link>
        <Link
          href="/timeline"
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-colors ${
            pathname.startsWith("/timeline") ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
          }`}
          title="タイムライン"
        >
          <Clock size={20} />
        </Link>
        <Link
          href="/workflows"
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-colors ${
            pathname.startsWith("/workflows") ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
          }`}
          title="ワークフロー"
        >
          <GitBranch size={20} />
        </Link>
        <Link
          href="/reports"
          className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-colors ${
            pathname.startsWith("/reports") ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
          }`}
          title="レポート"
        >
          <FileText size={20} />
        </Link>

        {/* Bottom */}
        <div className="mt-auto">
          <Link
            href="/settings"
            className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
              pathname.startsWith("/settings") ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
            }`}
            title="設定"
          >
            <Settings size={20} />
          </Link>
        </div>
      </aside>

      {/* GA4 expanded navigation panel */}
      {!collapsed && (
        <nav className="fixed top-0 left-[56px] h-full w-[220px] bg-white border-r border-[#dadce0] z-40 overflow-y-auto py-3">
          {/* Property selector */}
          <div className="px-4 pb-3 mb-1 border-b border-[#e8eaed]">
            <div className="text-[11px] text-[#5f6368] mb-0.5">プロパティ</div>
            <button className="flex items-center gap-1 text-[14px] font-medium text-[#202124] hover:text-[#1a73e8] cursor-pointer">
              ScreenFlow
              <ChevronDown size={14} />
            </button>
          </div>

          {/* Nav items */}
          <div className="px-2">
            {navStructure.map((item) => {
              if (item.children) {
                const isOpen = expanded[item.label] ?? false;
                const hasActive = item.children.some((c) => isActive(c.href));
                const Icon = item.icon;

                return (
                  <div key={item.label} className="mb-0.5">
                    <button
                      onClick={() => toggleSection(item.label)}
                      className={`w-full flex items-center gap-2 px-3 py-[7px] rounded-full text-[13px] transition-colors ${
                        hasActive ? "text-[#1a73e8]" : "text-[#202124] hover:bg-[#f1f3f4]"
                      }`}
                    >
                      {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      {Icon && <Icon size={16} />}
                      <span className="font-medium">{item.label}</span>
                    </button>
                    {isOpen && (
                      <div className="ml-5 pl-3 border-l border-[#e8eaed]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href!}
                            className={`block px-3 py-[6px] rounded-full text-[13px] transition-colors ${
                              isActive(child.href)
                                ? "bg-[#e8f0fe] text-[#1a73e8] font-medium"
                                : "text-[#3c4043] hover:bg-[#f1f3f4]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`flex items-center gap-2 px-3 py-[7px] rounded-full text-[13px] mb-0.5 transition-colors ${
                    isActive(item.href)
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-medium"
                      : "text-[#3c4043] hover:bg-[#f1f3f4]"
                  }`}
                >
                  {Icon && <Icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Bottom nav */}
          <div className="mt-4 pt-3 border-t border-[#e8eaed] px-2">
            {bottomNav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`flex items-center gap-2 px-3 py-[7px] rounded-full text-[13px] transition-colors ${
                    isActive(item.href)
                      ? "bg-[#e8f0fe] text-[#1a73e8] font-medium"
                      : "text-[#3c4043] hover:bg-[#f1f3f4]"
                  }`}
                >
                  {Icon && <Icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
