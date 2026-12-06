import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import { requireRole } from "@/lib/auth";

async function Shell({ children }: { children: React.ReactNode }) {
  const profile = await requireRole();
  return (
    <div className="min-h-screen bg-background lg:flex">
      <Sidebar name={profile.full_name} email={profile.email} role={profile.role} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="p-4 text-sm text-text-secondary sm:p-8">Loading...</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
