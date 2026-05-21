"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { addReminder } from "@/lib/store";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/Select";
import { Input } from "@/components/ui/Input";

interface SendReminderModalProps {
  open: boolean;
  onClose: () => void;
  schoolId: string;
}

const emptyForm = {
  classId: "",
  teacherId: "",
  subject: "",
  scheduledAt: "",
};

export function SendReminderModal({
  open,
  onClose,
  schoolId,
}: SendReminderModalProps) {
  const { data, setData } = useApp();
  const tr = useTranslation();

  const classes = data.classes.filter((c) => c.schoolId === schoolId);
  const teachers = data.teachers.filter((t) => t.schoolId === schoolId);

  const [classId, setClassId] = useState(emptyForm.classId);
  const [teacherId, setTeacherId] = useState(emptyForm.teacherId);
  const [subject, setSubject] = useState(emptyForm.subject);
  const [scheduledAt, setScheduledAt] = useState(emptyForm.scheduledAt);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filteredTeachers = classId
    ? teachers.filter((t) => t.classId === classId)
    : teachers;

  const subjectOptions = [
    ...new Set(
      [
        ...filteredTeachers.map((t) => t.subject),
        ...teachers.map((t) => t.subject),
      ].filter(Boolean)
    ),
  ];

  const reset = () => {
    setClassId(emptyForm.classId);
    setTeacherId(emptyForm.teacherId);
    setSubject(emptyForm.subject);
    setScheduledAt(emptyForm.scheduledAt);
    setErrors({});
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleClassChange = (v: string) => {
    setClassId(v);
    setTeacherId("");
    setSubject("");
  };

  const handleTeacherChange = (id: string) => {
    setTeacherId(id);
    const t = teachers.find((x) => x.id === id);
    if (t?.subject) setSubject(t.subject);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eMap: Record<string, string> = {};
    if (!classId) eMap.classId = tr("required");
    if (!teacherId) eMap.teacherId = tr("required");
    if (!subject.trim()) eMap.subject = tr("required");
    if (!scheduledAt) eMap.scheduledAt = tr("required");

    const scheduled = new Date(scheduledAt);
    if (scheduledAt && Number.isNaN(scheduled.getTime())) {
      eMap.scheduledAt = tr("required");
    }

    setErrors(eMap);
    if (Object.keys(eMap).length > 0) return;

    setData((prev) =>
      addReminder(prev, {
        schoolId,
        classId,
        teacherId,
        subject: subject.trim(),
        scheduledAt,
      })
    );
    reset();
    onClose();
  };

  const minDatetime = new Date().toISOString().slice(0, 16);

  const validTeacherId =
    teacherId && filteredTeachers.some((t) => t.id === teacherId)
      ? teacherId
      : "";

  return (
    <Modal open={open} onClose={handleClose} title={tr("sendReminder")}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {classes.length === 0 && (
          <p className="text-sm text-amber-700 bg-amber-50 rounded-lg px-3 py-2">
            Avval sinf qo&apos;shing
          </p>
        )}
        <Select
          label={tr("class")}
          value={classId}
          onChange={handleClassChange}
          placeholder={tr("selectClass")}
          options={classes.map((c) => ({ value: c.id, label: c.name }))}
          error={errors.classId}
          required
        />
        <Select
          label={tr("teachers")}
          value={validTeacherId}
          onChange={handleTeacherChange}
          placeholder={tr("selectTeacher")}
          options={filteredTeachers.map((t) => ({
            value: t.id,
            label: `${t.firstName} ${t.lastName}`,
          }))}
          error={errors.teacherId}
          required
        />
        <Select
          label={tr("subject")}
          value={subject}
          onChange={setSubject}
          placeholder={tr("selectSubject")}
          options={subjectOptions.map((s) => ({ value: s, label: s }))}
          error={errors.subject}
          required
        />
        <Input
          label={tr("datetime")}
          type="datetime-local"
          value={scheduledAt}
          min={minDatetime}
          onChange={(e) => setScheduledAt(e.target.value)}
          error={errors.scheduledAt}
          required
        />
        <Button type="submit" className="w-full" disabled={classes.length === 0}>
          {tr("submit")}
        </Button>
      </form>
    </Modal>
  );
}
