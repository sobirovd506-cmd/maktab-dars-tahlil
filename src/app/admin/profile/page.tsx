"use client";

import { User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";

export default function AdminProfilePage() {
  const { session, data } = useApp();
  const tr = useTranslation();
  const school = data.schools.find((s) => s.id === session?.schoolId);

  return (
    <div className="max-w-md mx-auto">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <User size={40} />
        </div>
        <h1 className="text-xl font-bold text-slate-800">{session?.name}</h1>
        <p className="text-slate-500 mt-1">{session?.email}</p>
        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left">
          <p className="text-sm text-slate-500">{tr("schoolName")}</p>
          <p className="font-medium">{school?.name}</p>
          <p className="text-sm text-slate-500 mt-3">{tr("address")}</p>
          <p className="font-medium">{school?.address}</p>
        </div>
      </div>
    </div>
  );
}
