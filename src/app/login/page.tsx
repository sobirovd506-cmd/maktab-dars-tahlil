"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, LogIn, UserPlus } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { authenticateDetailed, getDashboardPath, SUPER_ADMIN } from "@/lib/auth";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function LoginPage() {
  const { data, setSession, hydrated } = useApp();
  const router = useRouter();
  const tr = useTranslation();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    const result = authenticateDetailed(data, email, password);
    if (!result.ok) {
      setError(
        result.error === "blocked" ? tr("loginBlocked") : tr("loginError")
      );
      return;
    }
    setSession(result.session);
    router.push(getDashboardPath(result.session.role));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo(
      `Demo: Super admin mavjud — ${SUPER_ADMIN.email} / ${SUPER_ADMIN.password}`
    );
    setMode("login");
  };

  if (!hydrated) return <LoadingSpinner />;

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 animate-gradient" />
      <div className="login-blob top-20 left-10 h-64 w-64 bg-indigo-400" style={{ animationDelay: "0s" }} />
      <div className="login-blob bottom-20 right-10 h-48 w-48 bg-violet-400" style={{ animationDelay: "2s" }} />

      <header className="relative z-10 flex justify-end p-4">
        <LanguageSwitcher />
      </header>

      <div className="relative z-10 flex flex-1 items-center justify-center px-4 pb-12">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur animate-float shadow-lg">
              <GraduationCap size={36} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{tr("appName")}</h1>
            <p className="mt-2 text-indigo-100 text-sm">
              {mode === "login" ? tr("loginTitle") : tr("registerTitle")}
            </p>
          </div>

          <div className="rounded-2xl glass p-8 shadow-2xl border border-white/20">
            <div className="mb-6 flex rounded-xl bg-slate-100/80 p-1">
              <button
                type="button"
                onClick={() => { setMode("login"); setError(""); }}
                className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all duration-200 ${mode === "login" ? "bg-white shadow-md text-indigo-700" : "text-slate-600 hover:text-slate-800"}`}
              >
                <LogIn size={16} />
                {tr("login")}
              </button>
              <button
                type="button"
                onClick={() => { setMode("register"); setError(""); }}
                className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all duration-200 ${mode === "register" ? "bg-white shadow-md text-indigo-700" : "text-slate-600 hover:text-slate-800"}`}
              >
                <UserPlus size={16} />
                {tr("register")}
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700 animate-slide-down">
                {error}
              </div>
            )}
            {info && (
              <div className="mb-4 rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-sm text-blue-700 animate-slide-down">
                {info}
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <Input
                  label={tr("email")}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="superadmin@maktab.uz"
                />
                <Input
                  label={tr("password")}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <Button type="submit" className="w-full" size="lg">
                  {tr("login")}
                </Button>
                <p className="text-center text-xs text-slate-500 leading-relaxed">
                  Demo: superadmin@maktab.uz / superadmin123
                  <br />
                  Admin: admin@maktab15.uz / admin123
                  <br />
                  O&apos;qituvchi: dilnoza@maktab15.uz / teacher123
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <Input
                  label={tr("email")}
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                />
                <Input
                  label={tr("password")}
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                />
                <Button type="submit" className="w-full" size="lg">
                  {tr("register")}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
