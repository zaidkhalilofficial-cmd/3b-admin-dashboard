"use client";

import { useActionState } from "react";
import { createUser } from "@/app/actions";
import { ROLES } from "@/lib/roles";

const input =
  "min-w-0 rounded-md border border-border bg-surface px-3 py-2 text-sm";

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUser, undefined);
  return (
    <form action={action} className="space-y-3 rounded-xl border border-border bg-surface p-4 shadow-card">
      <h2 className="font-medium">Create user</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <input name="full_name" placeholder="Full name" required className={input} />
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="text" placeholder="Password (min 8)" required minLength={8} autoComplete="off" className={input} />
        <select name="role" defaultValue="employee" className={input}>
          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <button disabled={pending} className="rounded-md bg-primary px-4 py-2 text-sm text-white disabled:opacity-50">
          {pending ? "Creating..." : "Create"}
        </button>
      </div>
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      {state?.message && <p className="text-sm text-success">{state.message}</p>}
    </form>
  );
}
