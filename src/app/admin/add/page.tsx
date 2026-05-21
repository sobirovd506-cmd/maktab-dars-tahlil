"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { addTeacher, addClass, isEmailTaken } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/Select";

type Tab = "teacher" | "class";

export default function AdminAddPage() {
  const { data, setData, session } = useApp();
  const tr = useTranslation();
  const schoolId = session?.schoolId ?? "";
  const [tab, setTab] = useState<Tab>("teacher");

  const classes = data.classes.filter((c) => c.schoolId === schoolId);

  const [teacherForm, setTeacherForm] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    classId: "",
    email: "",
    password: "teacher123",
  });

  const [className, setClassName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");

  const validateTeacher = () => {
    const e: Record<string, string> = {};
    if (!teacherForm.firstName.trim()) e.firstName = tr("required");
    if (!teacherForm.lastName.trim()) e.lastName = tr("required");
    if (!teacherForm.subject.trim()) e.subject = tr("required");
    if (!teacherForm.classId) e.classId = tr("required");
    if (!teacherForm.email.trim()) e.email = tr("required");
    else if (isEmailTaken(data, teacherForm.email)) e.email = tr("emailExists");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateTeacher()) return;
    setData((prev) =>
      addTeacher(prev, {
        schoolId,
        firstName: teacherForm.firstName.trim(),
        lastName: teacherForm.lastName.trim(),
        subject: teacherForm.subject.trim(),
        classId: teacherForm.classId,
        email: teacherForm.email.trim().toLowerCase(),
        password: teacherForm.password,
      })
    );
    setTeacherForm({
      firstName: "",
      lastName: "",
      subject: "",
      classId: "",
      email: "",
      password: "teacher123",
    });
    setSuccess("O'qituvchi qo'shildi!");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className.trim()) {
      setErrors({ className: tr("required") });
      return;
    }
    setData((prev) => addClass(prev, { schoolId, name: className.trim() }));
    setClassName("");
    setSuccess("Sinf qo'shildi!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="max-w-xl mx-auto animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        {tr("addTeacher")} / {tr("addClass")}
      </h1>

      <div className="mb-6 flex rounded-lg bg-white border border-slate-200 p-1">
        <button
          type="button"
          onClick={() => setTab("teacher")}
          className={`flex-1 rounded-md py-2 text-sm font-medium transition ${tab === "teacher" ? "bg-blue-600 text-white" : "text-slate-600"}`}
        >
          {tr("addTeacher")}
        </button>
        <button
          type="button"
          onClick={() => setTab("class")}
          className={`flex-1 rounded-md py-2 text-sm font-medium transition ${tab === "class" ? "bg-blue-600 text-white" : "text-slate-600"}`}
        >
          {tr("addClass")}
        </button>
      </div>

      {success && (
        <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm animate-fade-in">
        {tab === "teacher" ? (
          <form onSubmit={handleAddTeacher} className="space-y-4">
            <Input
              label={tr("firstName")}
              value={teacherForm.firstName}
              onChange={(e) =>
                setTeacherForm({ ...teacherForm, firstName: e.target.value })
              }
              error={errors.firstName}
              required
            />
            <Input
              label={tr("lastName")}
              value={teacherForm.lastName}
              onChange={(e) =>
                setTeacherForm({ ...teacherForm, lastName: e.target.value })
              }
              error={errors.lastName}
              required
            />
            <Input
              label={tr("subject")}
              value={teacherForm.subject}
              onChange={(e) =>
                setTeacherForm({ ...teacherForm, subject: e.target.value })
              }
              error={errors.subject}
              required
            />
            <Select
              label={tr("class")}
              value={teacherForm.classId}
              onChange={(v) => setTeacherForm({ ...teacherForm, classId: v })}
              placeholder={tr("selectClass")}
              options={classes.map((c) => ({ value: c.id, label: c.name }))}
              error={errors.classId}
              required
            />
            <Input
              label={tr("email")}
              type="email"
              value={teacherForm.email}
              onChange={(e) =>
                setTeacherForm({ ...teacherForm, email: e.target.value })
              }
              error={errors.email}
              required
            />
            <Input
              label={tr("password")}
              type="password"
              value={teacherForm.password}
              onChange={(e) =>
                setTeacherForm({ ...teacherForm, password: e.target.value })
              }
            />
            <Button type="submit" className="w-full">
              {tr("save")}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleAddClass} className="space-y-4">
            <Input
              label={tr("class")}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              error={errors.className}
              placeholder="Masalan: 8-A"
              required
            />
            <Button type="submit" className="w-full">
              {tr("save")}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
