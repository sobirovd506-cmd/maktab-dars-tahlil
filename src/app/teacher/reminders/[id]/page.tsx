"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { addFeedback } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/Select";

export default function ReminderFeedbackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, setData, session } = useApp();
  const tr = useTranslation();
  const router = useRouter();

  const teacher = data.teachers.find((t) => t.id === session?.userId);
  const schoolId = session?.schoolId ?? "";
  const reminder = data.reminders.find(
    (r) => r.id === id && r.teacherId === session?.userId
  );
  const existingFeedback = data.feedbacks.find((f) => f.reminderId === id);

  const classes = data.classes.filter((c) => c.schoolId === schoolId);
  const subjects = teacher
    ? [teacher.subject, ...new Set(data.teachers.filter((t) => t.schoolId === schoolId).map((t) => t.subject))]
    : [];

  const uniqueSubjects = [...new Set(subjects)];

  const [classId, setClassId] = useState(reminder?.classId ?? teacher?.classId ?? "");
  const [subject, setSubject] = useState(reminder?.subject ?? teacher?.subject ?? "");
  const [form, setForm] = useState({
    pedagogicalSkill: "",
    lessonClarity: "",
    newMethodology: "",
    studentActivity: "",
    additionalAdvice: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!reminder || !teacher) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <p className="text-slate-500">Eslatma topilmadi</p>
        <Link href="/teacher/reminders" className="text-indigo-600 mt-4 inline-block">
          Orqaga
        </Link>
      </div>
    );
  }

  if (existingFeedback) {
    return (
      <div className="animate-fade-in">
        <Link
          href="/teacher/reminders"
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft size={18} />
          {tr("myReminders")}
        </Link>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
          <p className="font-medium text-green-800">Feedback allaqachon yuborilgan</p>
          <Link href="/teacher/reminders" className="mt-4 inline-block text-sm text-indigo-600">
            Orqaga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!classId) e.classId = tr("required");
    if (!subject) e.subject = tr("required");
    Object.entries(form).forEach(([key, val]) => {
      if (!val.trim()) e[key] = tr("required");
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setData((prev) =>
      addFeedback(prev, {
        schoolId,
        fromTeacherId: teacher.id,
        toTeacherId: reminder.teacherId,
        classId,
        subject,
        pedagogicalSkill: form.pedagogicalSkill.trim(),
        lessonClarity: form.lessonClarity.trim(),
        newMethodology: form.newMethodology.trim(),
        studentActivity: form.studentActivity.trim(),
        additionalAdvice: form.additionalAdvice.trim(),
        reminderId: reminder.id,
      })
    );
    router.push("/teacher/reminders");
  };

  return (
    <div className="animate-fade-in-up">
      <Link
        href="/teacher/reminders"
        className="mb-4 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600"
      >
        <ArrowLeft size={18} />
        {tr("myReminders")}
      </Link>

      <h1 className="text-xl font-bold text-slate-800 mb-6">
        {tr("reminderFeedback")}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-4 card-hover"
      >
        <div className="rounded-xl bg-indigo-50 p-4">
          <p className="text-sm text-indigo-600">{tr("firstName")} {tr("lastName")}</p>
          <p className="font-semibold text-slate-800">
            {teacher.firstName} {teacher.lastName}
          </p>
        </div>

        <Select
          label={tr("class")}
          value={classId}
          onChange={setClassId}
          options={classes.map((c) => ({ value: c.id, label: c.name }))}
          error={errors.classId}
          required
        />

        <Select
          label={tr("subject")}
          value={subject}
          onChange={setSubject}
          options={uniqueSubjects.map((s) => ({ value: s, label: s }))}
          error={errors.subject}
          required
        />

        <Textarea
          label={tr("pedagogicalSkill")}
          icon="🎓"
          value={form.pedagogicalSkill}
          onChange={(e) =>
            setForm({ ...form, pedagogicalSkill: e.target.value })
          }
          error={errors.pedagogicalSkill}
          required
        />
        <Textarea
          label={tr("lessonClarity")}
          icon="📖"
          value={form.lessonClarity}
          onChange={(e) => setForm({ ...form, lessonClarity: e.target.value })}
          error={errors.lessonClarity}
          required
        />
        <Textarea
          label={tr("newMethodology")}
          icon="🧠"
          value={form.newMethodology}
          onChange={(e) =>
            setForm({ ...form, newMethodology: e.target.value })
          }
          error={errors.newMethodology}
          required
        />
        <Textarea
          label={tr("studentActivity")}
          icon="👥"
          value={form.studentActivity}
          onChange={(e) =>
            setForm({ ...form, studentActivity: e.target.value })
          }
          error={errors.studentActivity}
          required
        />
        <Textarea
          label={tr("additionalAdvice")}
          icon="💡"
          value={form.additionalAdvice}
          onChange={(e) =>
            setForm({ ...form, additionalAdvice: e.target.value })
          }
          error={errors.additionalAdvice}
          required
        />

        <Button type="submit" className="w-full" size="lg">
          {tr("submit")}
        </Button>
      </form>
    </div>
  );
}
