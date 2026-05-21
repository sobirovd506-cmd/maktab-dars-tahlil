"use client";

import Link from "next/link";
import { Bell, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";

export default function TeacherRemindersPage() {
  const { data, session } = useApp();
  const tr = useTranslation();
  const teacherId = session?.userId ?? "";

  const myReminders = data.reminders
    .filter((r) => r.teacherId === teacherId)
    .sort(
      (a, b) =>
        new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
    );

  const getClassName = (id: string) =>
    data.classes.find((c) => c.id === id)?.name ?? "—";

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("uz-UZ", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const hasFeedback = (reminderId: string) =>
    data.feedbacks.some((f) => f.reminderId === reminderId);

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-800 mb-6">{tr("myReminders")}</h1>

      <div className="space-y-3">
        {myReminders.map((r) => {
          const submitted = hasFeedback(r.id);
          return (
            <Link
              key={r.id}
              href={`/teacher/reminders/${r.id}`}
              className={`flex items-center justify-between rounded-2xl border p-4 transition hover:shadow-md ${
                r.completed
                  ? "border-green-200 bg-green-50"
                  : submitted
                    ? "border-blue-200 bg-blue-50"
                    : "border-red-200 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-3">
                <Bell
                  size={22}
                  className={
                    r.completed
                      ? "text-green-600"
                      : submitted
                        ? "text-blue-600"
                        : "text-red-600"
                  }
                />
                <div>
                  <p className="font-medium text-slate-800">{r.subject}</p>
                  <p className="text-sm text-slate-600">
                    {getClassName(r.classId)} · {formatDate(r.scheduledAt)}
                  </p>
                  <p className="text-xs mt-1 text-slate-500">
                    {submitted ? "Feedback yuborilgan" : tr("sendFeedback")}
                  </p>
                </div>
              </div>
              <ChevronRight className="text-slate-400 shrink-0" size={20} />
            </Link>
          );
        })}

        {myReminders.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
            {tr("noData")}
          </div>
        )}
      </div>
    </div>
  );
}
