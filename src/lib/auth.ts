import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile, Role } from "@/lib/roles";

/** Current signed-in user's profile, or null. Cached per request. */
export const getProfile = cache(async (): Promise<Profile | null> => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return (data as Profile | null) ?? null;
});

/** Use in server components/actions. Redirects if signed out or lacking the role. */
export async function requireRole(allowed?: Role[]): Promise<Profile> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const profile = await getProfile();
  // Signed in but no readable profile: show an error. Redirecting to /login would loop,
  // because the proxy sends signed-in users away from /login.
  if (!profile) throw new Error("Your profile could not be loaded.");
  if (allowed && !allowed.includes(profile.role)) redirect("/dashboard");
  return profile;
}
