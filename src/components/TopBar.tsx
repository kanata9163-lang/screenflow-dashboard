"use client";

import { Search, HelpCircle, Grid3X3, Share2, Pencil, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useState } from "react";

export function TopBar() {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#dadce0] h-[64px] flex items-center justify-between px-4">
      {/* Left: Breadcrumb / title */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] text-[#5f6368]">すべてのアカウント &gt; ScreenFlow</span>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-[560px] mx-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5f6368]" />
          <input
            type="text"
            placeholder="レポートやヘルプを検索"
            className="w-full pl-10 pr-4 py-2 bg-[#f1f3f4] border-0 rounded-full text-[14px] text-[#202124] outline-none focus:bg-white focus:ring-1 focus:ring-[#1a73e8] focus:shadow-sm transition-all placeholder:text-[#5f6368]"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors" title="ヘルプ">
          <HelpCircle size={20} />
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors" title="共有">
          <Share2 size={20} />
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] transition-colors" title="Google Apps">
          <Grid3X3 size={20} />
        </button>

        {/* User avatar */}
        <div className="relative ml-2">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-8 h-8 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-[14px] font-medium cursor-pointer hover:shadow-md transition-shadow"
          >
            {user?.name?.[0]?.toUpperCase() || "U"}
          </button>

          {showUserMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
              <div className="absolute right-0 top-12 w-[300px] bg-white rounded-lg border border-[#dadce0] shadow-xl z-50 py-4">
                <div className="px-6 pb-4 border-b border-[#e8eaed]">
                  <p className="text-[14px] font-medium text-[#202124]">{user?.name}</p>
                  <p className="text-[12px] text-[#5f6368]">{user?.email}</p>
                </div>
                <div className="py-2">
                  <button
                    onClick={() => { setShowUserMenu(false); logout(); }}
                    className="w-full flex items-center gap-3 px-6 py-2 text-[14px] text-[#3c4043] hover:bg-[#f1f3f4] transition-colors cursor-pointer"
                  >
                    <LogOut size={18} />
                    ログアウト
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
