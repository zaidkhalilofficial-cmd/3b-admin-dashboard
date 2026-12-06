import { updateUserRole } from "@/app/actions";
import { CreateUserForm } from "@/components/create-user-form";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { ROLES, type Profile } from "@/lib/roles";

export default async function UsersPage() {
  const me = await requireRole(["admin"]);
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  const users = (data ?? []) as Profile[];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Users</h1>
      <CreateUserForm />
      <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="border-b border-border text-text-secondary">
          <tr><th className="py-2 pr-4">Name</th><th className="pr-4">Email</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b border-border">
              <td className="py-2 pr-4">{u.full_name ?? "—"}</td>
              <td className="pr-4">{u.email}</td>
              <td>
                {u.id === me.id ? (
                  <span className="uppercase text-text-secondary">{u.role} (you)</span>
                ) : (
                  <form action={updateUserRole} className="flex gap-2">
                    <input type="hidden" name="userId" value={u.id} />
                    <select name="role" defaultValue={u.role} className="rounded border border-border bg-surface px-2 py-1">
                      {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <button className="rounded bg-primary px-3 py-1 text-white">Save</button>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
