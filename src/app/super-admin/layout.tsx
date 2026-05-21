import { AuthGuard } from "@/components/AuthGuard";
import { SuperAdminNav } from "@/components/super-admin/SuperAdminNav";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard allowedRoles={["super_admin"]}>
      <div className="min-h-screen page-gradient">
        <SuperAdminNav />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </AuthGuard>
  );
}
