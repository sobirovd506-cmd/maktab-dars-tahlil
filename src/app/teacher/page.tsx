"use client";

import { MessageSquare, Calendar } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { staggerAnim } from "@/lib/utils";

export default function TeacherHomePage() {
  const { data, session } = useApp();
  const tr = useTranslation();
  const teacherId = session?.userId ?? "";
  const schoolId = session?.schoolId ?? "";

  const peerFeedbacks = data.feedbacks
    .filter(
      (f) =>
        f.schoolId === schoolId &&
        f.toTeacherId === teacherId &&
        f.fromTeacherId !== teacherId
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  const getTeacherName = (id: string) => {
    const t = data.teachers.find((x) => x.id === id);
    return t ? `${t.firstName} ${t.lastName}` : tr("from");
  };

  const getClassName = (id: string) =>
    data.classes.find((c) => c.id === id)?.name ?? "—";

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString("uz-UZ", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-xl font-bold text-slate-800 mb-1">{tr("welcome")}!</h1>
      <p className="text-slate-500 text-sm mb-6">{tr("peerFeedback")}</p>

      <div className="space-y-4">
        {peerFeedbacks.map((fb, i) => (
          <article
            key={fb.id}
            className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm card-hover ${staggerAnim(i)}`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <MessageSquare size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-800">
                  {tr("from")}: {getTeacherName(fb.fromTeacherId)}
                </p>
                <p className="text-sm text-slate-600">
                  {fb.subject} · {getClassName(fb.classId)}
                </p>
                <p className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                  <Calendar size={12} />
                  {formatDate(fb.createdAt)}
                </p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-3">
              <p>
                <span className="font-medium">🎓 {tr("pedagogicalSkill")}:</span>{" "}
                {fb.pedagogicalSkill}
              </p>
              <p>
                <span className="font-medium">📖 {tr("lessonClarity")}:</span>{" "}
                {fb.lessonClarity}
              </p>
              <p>
                <span className="font-medium">🧠 {tr("newMethodology")}:</span>{" "}
                {fb.newMethodology}
              </p>
            </div>
          </article>
        ))}

        {peerFeedbacks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
            <MessageSquare className="mx-auto mb-3 text-slate-300" size={40} />
            <p>{tr("noData")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
