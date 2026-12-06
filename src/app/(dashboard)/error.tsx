"use client";

import { logout } from "@/app/actions";

export default function DashboardError({ error }: { error: Error }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-8 text-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-text-secondary">{error.message}</p>
      <form action={logout}>
        <button className="rounded-md bg-primary px-4 py-2 text-sm text-white">Sign out</button>
      </form>
    </div>
  );
}
