"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/lib/types";
import { getDashboardPath } from "@/lib/auth";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { session, hydrated } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/login");
      return;
    }
    if (!allowedRoles.includes(session.role)) {
      router.replace(getDashboardPath(session.role));
    }
  }, [session, hydrated, allowedRoles, router, pathname]);

  if (!hydrated || !session || !allowedRoles.includes(session.role)) {
    return <LoadingSpinner />;
  }

  return <>{children}</>;
}
