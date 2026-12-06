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
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-text-secondary">
          <tr><th className="py-2">Name</th><th>Email</th><th>Joined</th></tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id} className="border-b border-border">
              <td className="py-2">{e.full_name ?? "—"}</td>
              <td>{e.email}</td>
              <td>{new Date(e.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
          {employees.length === 0 && <tr><td colSpan={3} className="py-4 text-text-secondary">No employees yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
