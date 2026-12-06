"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

const input =
  "w-full rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary";

export function AuthForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form action={action} className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-surface p-6 shadow-card shadow-sm">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <label className="block space-y-1 text-sm">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        <label className="block space-y-1 text-sm">
          <span>Password</span>
          <input name="password" type="password" required autoComplete="current-password" className={input} />
        </label>
        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-md bg-primary py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Please wait..." : "Sign in"}
        </button>
        <p className="text-center text-xs text-text-secondary">Accounts are created by an administrator.</p>
      </form>
    </main>
  );
}
