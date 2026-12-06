import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import { requireRole } from "@/lib/auth";

async function Shell({ children }: { children: React.ReactNode }) {
  const profile = await requireRole();
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar name={profile.full_name} email={profile.email} role={profile.role} />
      <main className="min-w-0 flex-1 p-8 lg:p-10">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-text-secondary">Loading...</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
