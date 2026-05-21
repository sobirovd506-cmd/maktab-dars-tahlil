"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Users,
  PlusCircle,
  Bell,
  LogOut,
  User,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/admin/teachers", icon: Users, key: "teachers" },
  { href: "/admin/add", icon: PlusCircle, key: "addTeacher" },
  { href: "/admin/reminders", icon: Bell, key: "reminders" },
];

export function AdminNav() {
  const { session, data, setSession } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const tr = useTranslation();

  const school = data.schools.find((s) => s.id === session?.schoolId);

  const logout = () => {
    setSession(null);
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 glass shadow-sm animate-slide-down">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-bold text-slate-800">
              {school?.name ?? tr("appName")}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {links.map(({ href, icon: Icon, key }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  pathname === href
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={18} />
                {tr(key)}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              href="/admin/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
              title={tr("profile")}
            >
              <User size={18} />
            </Link>
            <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:inline-flex">
              <LogOut size={16} />
            </Button>
          </div>
        </div>

        <div className="flex md:hidden gap-1 pb-3 overflow-x-auto">
          {links.map(({ href, icon: Icon, key }) => (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium ${
                pathname === href ? "bg-blue-50 text-blue-700" : "text-slate-600 bg-slate-50"
              }`}
            >
              <Icon size={14} />
              {tr(key)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
