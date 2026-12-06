import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/actions";
import { requireRole } from "@/lib/auth";
import type { Role } from "@/lib/roles";

const NAV: { href: string; label: string; roles: Role[] }[] = [
  { href: "/dashboard", label: "Overview", roles: ["employee", "manager", "admin"] },
  { href: "/dashboard/team", label: "Team", roles: ["manager", "admin"] },
  { href: "/dashboard/users", label: "Users", roles: ["admin"] },
];

async function Shell({ children }: { children: React.ReactNode }) {
  const profile = await requireRole();

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col border-r border-border bg-surface p-4">
        <h2 className="mb-6 text-lg font-semibold">Dashboard</h2>
        <nav className="flex-1 space-y-1 text-sm">
          {NAV.filter((n) => n.roles.includes(profile.role)).map((n) => (
            <Link key={n.href} href={n.href} className="block rounded-md px-3 py-2 hover:bg-primary-light hover:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 border-t border-border pt-4 text-xs">
          <p className="truncate">{profile.full_name ?? profile.email}</p>
          <p className="uppercase tracking-wide text-text-secondary">{profile.role}</p>
          <form action={logout}>
            <button className="underline">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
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
