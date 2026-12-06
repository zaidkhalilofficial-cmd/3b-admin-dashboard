"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, ShieldCheck, Users, UsersRound, type LucideIcon } from "lucide-react";
import { logout } from "@/app/actions";
import type { Role } from "@/lib/roles";

const NAV: { href: string; label: string; icon: LucideIcon; roles: Role[] }[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["employee", "manager", "admin"] },
  { href: "/dashboard/team", label: "Team", icon: UsersRound, roles: ["manager", "admin"] },
  { href: "/dashboard/users", label: "Users", icon: Users, roles: ["admin"] },
];

const ROLE_STYLES: Record<Role, string> = {
  admin: "bg-primary-light text-primary",
  manager: "bg-amber-50 text-warning",
  employee: "bg-sky-50 text-info",
};

function initials(name: string) {
  return name.split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");
}

export function Sidebar({ name, email, role }: { name: string | null; email: string; role: Role }) {
  const pathname = usePathname();
  const display = name ?? email;

  return (
    <aside className="sticky top-0 z-10 flex h-screen w-64 shrink-0 flex-col bg-surface shadow-sidebar">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-700 text-white shadow-md shadow-primary/30">
          <ShieldCheck className="size-5" strokeWidth={2.25} />
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-text-primary">3B Dashboard</p>
          <p className="text-xs text-text-secondary">Workspace</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-text-secondary/80">Menu</p>
        <ul className="space-y-1">
          {NAV.filter((n) => n.roles.includes(role)).map(({ href, label, icon: Icon }) => {
            const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-primary-light font-medium text-primary"
                      : "text-text-secondary hover:bg-background hover:text-text-primary"
                  }`}
                >
                  {active && <span className="absolute inset-y-2 -left-4 w-1 rounded-r-full bg-primary" />}
                  <Icon className="size-[18px] shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User card */}
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
            {initials(display)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text-primary" title={display}>{display}</p>
            <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${ROLE_STYLES[role]}`}>
              {role}
            </span>
          </div>
          <form action={logout}>
            <button
              aria-label="Sign out"
              title="Sign out"
              className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-red-50 hover:text-danger"
            >
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
