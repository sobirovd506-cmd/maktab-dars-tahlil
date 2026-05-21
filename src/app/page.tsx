"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { getDashboardPath } from "@/lib/auth";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function HomePage() {
  const { session, hydrated } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (session) {
      router.replace(getDashboardPath(session.role));
    } else {
      router.replace("/login");
    }
  }, [session, hydrated, router]);

  return <LoadingSpinner />;
}
