import { AuthGuard } from "@/components/AuthGuard";
import { TeacherNav } from "@/components/teacher/TeacherNav";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard allowedRoles={["teacher"]}>
      <div className="min-h-screen page-gradient">
        <TeacherNav />
        <main className="mx-auto max-w-3xl px-4 py-6 pb-12">{children}</main>
      </div>
    </AuthGuard>
  );
}
