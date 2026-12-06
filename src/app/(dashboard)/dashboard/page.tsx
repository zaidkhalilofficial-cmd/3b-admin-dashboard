import { requireRole } from "@/lib/auth";

export default async function DashboardPage() {
  const profile = await requireRole();
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">Welcome, {profile.full_name ?? profile.email}</h1>
      <p className="text-text-secondary">You are signed in as {profile.role}.</p>
    </div>
  );
}
