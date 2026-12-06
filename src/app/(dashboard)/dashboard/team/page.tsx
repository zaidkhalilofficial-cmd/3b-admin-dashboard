import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/roles";

export default async function TeamPage() {
  await requireRole(["manager", "admin"]);
  const supabase = await createClient();
  // RLS limits managers to employees; admins see everyone, so filter explicitly.
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "employee")
    .order("created_at", { ascending: false });
  const employees = (data ?? []) as Profile[];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Team</h1>
      <div className="overflow-x-auto">
      <table className="w-full min-w-[30rem] text-left text-sm">
        <thead className="border-b border-border text-text-secondary">
          <tr><th className="py-2 pr-4">Name</th><th className="pr-4">Email</th><th>Joined</th></tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id} className="border-b border-border">
              <td className="py-2 pr-4">{e.full_name ?? "—"}</td>
              <td className="pr-4">{e.email}</td>
              <td>{new Date(e.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
          {employees.length === 0 && <tr><td colSpan={3} className="py-4 text-text-secondary">No employees yet.</td></tr>}
        </tbody>
      </table>
      </div>
    </div>
  );
}
