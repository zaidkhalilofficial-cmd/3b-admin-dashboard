"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, ShieldCheck, Users, UsersRound, X, type LucideIcon } from "lucide-react";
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
  const [open, setOpen] = useState(false);

  // Close the mobile drawer with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-surface px-4 py-3 lg:hidden">
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="-ml-2 rounded-lg p-2 text-text-secondary hover:bg-background hover:text-text-primary"
        >
          <Menu className="size-5" />
        </button>
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-700 text-white">
          <ShieldCheck className="size-4" strokeWidth={2.25} />
        </div>
        <p className="text-[15px] font-semibold text-text-primary">3B Dashboard</p>
      </header>

      {/* Mobile backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-900/40 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 shrink-0 flex-col bg-surface shadow-sidebar transition-transform duration-200 lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-700 text-white shadow-md shadow-primary/30">
          <ShieldCheck className="size-5" strokeWidth={2.25} />
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-text-primary">3B Dashboard</p>
          <p className="text-xs text-text-secondary">Workspace</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="ml-auto rounded-lg p-2 text-text-secondary hover:bg-background lg:hidden"
        >
          <X className="size-5" />
        </button>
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
                  onClick={() => setOpen(false)}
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
    </>
  );
}
