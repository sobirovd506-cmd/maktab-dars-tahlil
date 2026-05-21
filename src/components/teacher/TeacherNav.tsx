"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, Bell, LogOut, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function TeacherNav() {
  const { session, setSession } = useApp();
  const router = useRouter();
  const tr = useTranslation();

  const logout = () => {
    setSession(null);
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 glass shadow-sm animate-slide-down">
      <div className="mx-auto max-w-3xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-slate-800">{session?.name}</p>
            <p className="truncate text-xs text-slate-500">{session?.subject}</p>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <Link
              href="/teacher/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-700"
            >
              <User size={18} />
            </Link>
            <button
              onClick={logout}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <Link
            href="/teacher"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-50 py-2 text-sm font-medium text-indigo-700"
          >
            <Home size={16} />
            {tr("home")}
          </Link>
          <Link
            href="/teacher/reminders"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-100 py-2 text-sm font-medium text-slate-700"
          >
            <Bell size={16} />
            {tr("myReminders")}
          </Link>
        </div>
      </div>
    </nav>
  );
}
