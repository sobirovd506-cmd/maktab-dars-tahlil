"use client";

import { Check, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { toggleReminderComplete } from "@/lib/store";

export default function RemindersPage() {
  const { data, setData, session } = useApp();
  const tr = useTranslation();
  const schoolId = session?.schoolId ?? "";

  const reminders = data.reminders
    .filter((r) => r.schoolId === schoolId)
    .sort(
      (a, b) =>
        new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()
    );

  const completed = reminders.filter((r) => r.completed);
  const pending = reminders.filter((r) => !r.completed);

  const getTeacherName = (id: string) => {
    const t = data.teachers.find((x) => x.id === id);
    return t ? `${t.firstName} ${t.lastName}` : "—";
  };

  const getClassName = (id: string) =>
    data.classes.find((c) => c.id === id)?.name ?? "—";

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("uz-UZ", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const ReminderCard = ({
    reminder,
    done,
  }: {
    reminder: (typeof reminders)[0];
    done: boolean;
  }) => (
    <div
      className={`rounded-xl border p-4 card-hover transition-all duration-300 ${
        done
          ? "border-green-200 bg-green-50"
          : "border-red-200 bg-red-50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-slate-800">
            {getTeacherName(reminder.teacherId)} — {reminder.subject}
          </p>
          <p className="text-sm text-slate-600 mt-1">
            {tr("class")}: {getClassName(reminder.classId)}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            {formatDate(reminder.scheduledAt)}
          </p>
        </div>
        <button
          onClick={() =>
            setData((prev) => toggleReminderComplete(prev, reminder.id))
          }
          className={`shrink-0 rounded-full p-2 transition ${
            done
              ? "bg-green-200 text-green-800 hover:bg-green-300"
              : "bg-red-200 text-red-800 hover:bg-red-300"
          }`}
          title={done ? tr("notCompleted") : tr("completed")}
        >
          {done ? <Check size={20} /> : <X size={20} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-800 mb-8">{tr("reminders")}</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-green-700 mb-4">
            <Check size={22} />
            {tr("completed")}
          </h2>
          <div className="space-y-3">
            {completed.map((r) => (
              <ReminderCard key={r.id} reminder={r} done />
            ))}
            {completed.length === 0 && (
              <p className="text-slate-500 text-sm py-4">{tr("noData")}</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-red-700 mb-4">
            <X size={22} />
            {tr("notCompleted")}
          </h2>
          <div className="space-y-3">
            {pending.map((r) => (
              <ReminderCard key={r.id} reminder={r} done={false} />
            ))}
            {pending.length === 0 && (
              <p className="text-slate-500 text-sm py-4">{tr("noData")}</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
