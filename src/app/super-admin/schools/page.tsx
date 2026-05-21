"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Settings } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/hooks/useTranslation";
import { getSchoolStats, addSchool, isEmailTaken } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { staggerAnim } from "@/lib/utils";

export default function SchoolsPage() {
  const { data, setData } = useApp();
  const tr = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    address: "",
    adminEmail: "",
    adminPassword: "",
    adminName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = tr("required");
    if (!form.address.trim()) e.address = tr("required");
    if (!form.adminEmail.trim()) e.adminEmail = tr("required");
    if (!form.adminPassword.trim()) e.adminPassword = tr("required");
    if (!form.adminName.trim()) e.adminName = tr("required");
    if (
      form.adminEmail.trim() &&
      isEmailTaken(data, form.adminEmail)
    ) {
      e.adminEmail = tr("emailExists");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setData((prev) =>
      addSchool(prev, {
        name: form.name.trim(),
        address: form.address.trim(),
        adminEmail: form.adminEmail.trim().toLowerCase(),
        adminPassword: form.adminPassword,
        adminName: form.adminName.trim(),
      })
    );
    setForm({ name: "", address: "", adminEmail: "", adminPassword: "", adminName: "" });
    setModalOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-800">{tr("schools")}</h1>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={18} />
          {tr("addSchool")}
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-medium">{tr("schoolName")}</th>
                <th className="px-6 py-4 font-medium">{tr("address")}</th>
                <th className="px-6 py-4 font-medium">{tr("adminName")}</th>
                <th className="px-6 py-4 font-medium">{tr("classCount")}</th>
                <th className="px-6 py-4 font-medium">{tr("teacherCount")}</th>
                <th className="px-6 py-4 font-medium">{tr("status")}</th>
                <th className="px-6 py-4 font-medium">{tr("actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.schools.map((school, i) => {
                const stats = getSchoolStats(data, school.id);
                return (
                  <tr
                    key={school.id}
                    className={`hover:bg-indigo-50/50 transition-colors ${staggerAnim(i)}`}
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">{school.name}</td>
                    <td className="px-6 py-4 text-slate-600">{school.address}</td>
                    <td className="px-6 py-4 text-slate-600">{school.adminName}</td>
                    <td className="px-6 py-4">{stats.classCount}</td>
                    <td className="px-6 py-4">{stats.teacherCount}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          school.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {school.status === "active" ? tr("active") : tr("blocked")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link href={`/super-admin/schools/${school.id}`}>
                        <Button variant="secondary" size="sm">
                          <Settings size={16} />
                          {tr("controlPanel")}
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {data.schools.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    {tr("noData")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={tr("addSchool")}>
        <form onSubmit={handleAddSchool} className="space-y-4">
          <Input
            label={tr("schoolName")}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
            required
          />
          <Input
            label={tr("address")}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            error={errors.address}
            required
          />
          <Input
            label={tr("adminName")}
            value={form.adminName}
            onChange={(e) => setForm({ ...form, adminName: e.target.value })}
            error={errors.adminName}
            required
          />
          <Input
            label={tr("email")}
            type="email"
            value={form.adminEmail}
            onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
            error={errors.adminEmail}
            required
          />
          <Input
            label={tr("password")}
            type="password"
            value={form.adminPassword}
            onChange={(e) => setForm({ ...form, adminPassword: e.target.value })}
            error={errors.adminPassword}
            required
          />
          <div className="flex gap-3 pt-2">
            <Button type="submit" className="flex-1">
              {tr("save")}
            </Button>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              {tr("cancel")}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
