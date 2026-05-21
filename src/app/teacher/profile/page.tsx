"use client";

import { User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";

export default function TeacherProfilePage() {
  const { session, data } = useApp();
  const tr = useTranslation();
  const teacher = data.teachers.find((t) => t.id === session?.userId);
  const className = teacher
    ? data.classes.find((c) => c.id === teacher.classId)?.name
    : "—";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm text-center animate-fade-in">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
        <User size={40} />
      </div>
      <h1 className="text-xl font-bold text-slate-800">{session?.name}</h1>
      <p className="text-indigo-600 font-medium mt-1">{session?.subject}</p>
      <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left space-y-3">
        <div>
          <p className="text-sm text-slate-500">{tr("email")}</p>
          <p className="font-medium">{session?.email}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500">{tr("class")}</p>
          <p className="font-medium">{className}</p>
        </div>
      </div>
    </div>
  );
}
