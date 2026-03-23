"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Monitor, Eye, EyeOff } from "lucide-react";

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = await login(email, password);
    if (!success) {
      setError("メールアドレスまたはパスワードが正しくありません");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4">
      <div className="w-full max-w-[448px]">
        {/* Google-style login card */}
        <div className="bg-white rounded-lg border border-[#dadce0] px-10 py-12 shadow-sm">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#1a73e8] flex items-center justify-center">
              <Monitor size={24} className="text-white" />
            </div>
          </div>

          <h1 className="text-[24px] font-normal text-[#202124] text-center mb-1">
            ログイン
          </h1>
          <p className="text-[16px] text-[#202124] text-center mb-8">
            ScreenFlow アカウント
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder=" "
                className="peer w-full px-4 pt-5 pb-2 border border-[#dadce0] rounded text-[16px] text-[#202124] outline-none focus:border-[#1a73e8] focus:border-2 focus:pt-[19px] focus:pb-[7px] transition-all"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-[16px] text-[#5f6368] pointer-events-none transition-all peer-focus:top-3 peer-focus:text-[12px] peer-focus:text-[#1a73e8] peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[12px]">
                メールアドレス
              </label>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder=" "
                className="peer w-full px-4 pt-5 pb-2 pr-12 border border-[#dadce0] rounded text-[16px] text-[#202124] outline-none focus:border-[#1a73e8] focus:border-2 focus:pt-[19px] focus:pb-[7px] transition-all"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-[16px] text-[#5f6368] pointer-events-none transition-all peer-focus:top-3 peer-focus:text-[12px] peer-focus:text-[#1a73e8] peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[12px]">
                パスワード
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#5f6368] hover:text-[#202124]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-2 text-[14px] text-[#d93025]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#d93025" className="mt-0.5 flex-shrink-0">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
                {error}
              </div>
            )}

            <div className="flex items-center justify-between pt-4">
              <a href="#" className="text-[14px] font-medium text-[#1a73e8] hover:text-[#1557b0]">
                アカウントを作成
              </a>
              <button
                type="submit"
                disabled={loading}
                className="h-[36px] px-6 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-[14px] font-medium rounded cursor-pointer disabled:opacity-50 transition-colors shadow-sm"
              >
                {loading ? "ログイン中..." : "次へ"}
              </button>
            </div>
          </form>
        </div>

        {/* Demo hint */}
        <div className="mt-6 px-10 py-4 bg-white rounded-lg border border-[#dadce0]">
          <p className="text-[12px] text-[#5f6368] text-center mb-2">デモアカウント</p>
          <div className="space-y-1">
            <p className="text-[12px] text-[#202124] text-center font-mono">
              admin@screenflow.app / admin
            </p>
            <p className="text-[12px] text-[#5f6368] text-center">
              または任意メール + パスワード: screenflow
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between px-4">
          <span className="text-[12px] text-[#5f6368]">日本語</span>
          <div className="flex gap-4">
            <span className="text-[12px] text-[#5f6368]">ヘルプ</span>
            <span className="text-[12px] text-[#5f6368]">プライバシー</span>
            <span className="text-[12px] text-[#5f6368]">利用規約</span>
          </div>
        </div>
      </div>
    </div>
  );
}
