"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, LogOut } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";

export function SuperAdminNav() {
  const { setSession } = useApp();
  const router = useRouter();
  const tr = useTranslation();

  const logout = () => {
    setSession(null);
    router.push("/login");
  };

  return (
    <nav className="border-b border-slate-200/80 glass shadow-sm animate-slide-down">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/super-admin/schools" className="flex items-center gap-2 font-semibold text-slate-800">
          <Building2 className="text-blue-600" size={24} />
          {tr("appName")}
        </Link>
        <Button variant="ghost" size="sm" onClick={logout}>
          <LogOut size={18} />
          {tr("logout")}
        </Button>
      </div>
    </nav>
  );
}
