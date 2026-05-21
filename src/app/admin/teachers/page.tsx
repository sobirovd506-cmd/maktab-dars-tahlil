"use client";

import { useState } from "react";
import { Pencil, Trash2, Bell } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { deleteTeacher, updateTeacher } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/Select";
import { SendReminderModal } from "@/components/admin/SendReminderModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Teacher } from "@/lib/types";
import { staggerAnim } from "@/lib/utils";

export default function TeachersPage() {
  const { data, setData, session } = useApp();
  const tr = useTranslation();
  const schoolId = session?.schoolId ?? "";

  const teachers = data.teachers.filter((t) => t.schoolId === schoolId);
  const classes = data.classes.filter((c) => c.schoolId === schoolId);

  const [editTeacher, setEditTeacher] = useState<Teacher | null>(null);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    classId: "",
  });

  const openEdit = (t: Teacher) => {
    setEditTeacher(t);
    setEditForm({
      firstName: t.firstName,
      lastName: t.lastName,
      subject: t.subject,
      classId: t.classId,
    });
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTeacher) return;
    setData((prev) =>
      updateTeacher(prev, editTeacher.id, {
        firstName: editForm.firstName.trim(),
        lastName: editForm.lastName.trim(),
        subject: editForm.subject.trim(),
        classId: editForm.classId,
      })
    );
    setEditTeacher(null);
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setData((prev) => deleteTeacher(prev, deleteId));
    setDeleteId(null);
  };

  const getClassName = (classId: string) =>
    classes.find((c) => c.id === classId)?.name ?? "—";

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-800">{tr("teachers")}</h1>
        <Button onClick={() => setReminderOpen(true)}>
          <Bell size={18} />
          {tr("sendReminder")}
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-medium">{tr("firstName")}</th>
                <th className="px-6 py-4 font-medium">{tr("lastName")}</th>
                <th className="px-6 py-4 font-medium">{tr("subject")}</th>
                <th className="px-6 py-4 font-medium">{tr("class")}</th>
                <th className="px-6 py-4 font-medium w-32">{tr("actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((teacher, i) => (
                <tr
                  key={teacher.id}
                  className={`group hover:bg-indigo-50/50 transition-colors ${staggerAnim(i)}`}
                >
                  <td className="px-6 py-4 font-medium">{teacher.firstName}</td>
                  <td className="px-6 py-4">{teacher.lastName}</td>
                  <td className="px-6 py-4">{teacher.subject}</td>
                  <td className="px-6 py-4">{getClassName(teacher.classId)}</td>
                  <td className="px-6 py-4">
                    <div className="table-row-actions flex gap-2">
                      <button
                        onClick={() => openEdit(teacher)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 transition"
                        title={tr("edit")}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteId(teacher.id)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50 transition"
                        title={tr("delete")}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    {tr("noData")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!editTeacher}
        onClose={() => setEditTeacher(null)}
        title={tr("edit")}
      >
        <form onSubmit={handleEdit} className="space-y-4">
          <Input
            label={tr("firstName")}
            value={editForm.firstName}
            onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
            required
          />
          <Input
            label={tr("lastName")}
            value={editForm.lastName}
            onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
            required
          />
          <Input
            label={tr("subject")}
            value={editForm.subject}
            onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })}
            required
          />
          <Select
            label={tr("class")}
            value={editForm.classId}
            onChange={(v) => setEditForm({ ...editForm, classId: v })}
            options={classes.map((c) => ({ value: c.id, label: c.name }))}
            required
          />
          <Button type="submit" className="w-full">
            {tr("save")}
          </Button>
        </form>
      </Modal>

      <SendReminderModal
        open={reminderOpen}
        onClose={() => setReminderOpen(false)}
        schoolId={schoolId}
      />

      <ConfirmDialog
        open={!!deleteId}
        title={tr("delete")}
        message={tr("confirmDelete")}
        confirmLabel={tr("delete")}
        cancelLabel={tr("cancel")}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
