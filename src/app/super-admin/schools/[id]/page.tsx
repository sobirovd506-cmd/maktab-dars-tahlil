"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { updateSchoolStatus, getSchoolStats } from "@/lib/store";
import { Switch } from "@/components/ui/Switch";
import { Button } from "@/components/ui/Button";

export default function SchoolControlPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, setData } = useApp();
  const tr = useTranslation();
  const school = data.schools.find((s) => s.id === id);

  if (!school) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Maktab topilmadi</p>
        <Link href="/super-admin/schools" className="text-blue-600 mt-4 inline-block">
          Orqaga
        </Link>
      </div>
    );
  }

  const stats = getSchoolStats(data, school.id);
  const isActive = school.status === "active";

  const toggleStatus = () => {
    setData((prev) =>
      updateSchoolStatus(prev, school.id, isActive ? "blocked" : "active")
    );
  };

  return (
    <div className="max-w-2xl">
      <Link
        href="/super-admin/schools"
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        {tr("schools")}
      </Link>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm animate-scale-in card-hover">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">{school.name}</h1>
        <p className="text-slate-600 mb-6">{school.address}</p>

        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">{tr("adminName")}</p>
            <p className="font-semibold">{school.adminName}</p>
            <p className="text-sm text-slate-600 mt-1">{school.adminEmail}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">{tr("classCount")} / {tr("teacherCount")}</p>
            <p className="font-semibold text-lg">
              {stats.classCount} / {stats.teacherCount}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <h2 className="font-semibold text-slate-800 mb-4">{tr("toggleStatus")}</h2>
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="font-medium">
                {isActive ? tr("active") : tr("blocked")}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {isActive
                  ? "Maktab admin va o'qituvchilar tizimga kira oladi"
                  : "Kirish bloklangan"}
              </p>
            </div>
            <Switch
              checked={isActive}
              onChange={toggleStatus}
              label=""
            />
          </div>
        </div>

        <div className="mt-6">
          <Link href="/super-admin/schools">
            <Button variant="secondary">{tr("cancel")}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
