import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile, Role } from "@/lib/roles";

/**
 * Signed-in user's id, or null. getClaims() verifies the JWT locally against the
 * project's cached signing keys, so it avoids a network round trip to Supabase Auth
 * (unlike getUser()). Cached per request so layout + page share one result.
 */
export const getUserId = cache(async (): Promise<string | null> => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims.sub ?? null;
});

/** Current signed-in user's profile, or null. Cached per request. */
export const getProfile = cache(async (): Promise<Profile | null> => {
  const userId = await getUserId();
  if (!userId) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
  return (data as Profile | null) ?? null;
});

/** Use in server components/actions. Redirects if signed out or lacking the role. */
export async function requireRole(allowed?: Role[]): Promise<Profile> {
  if (!(await getUserId())) redirect("/login");
  const profile = await getProfile();
  // Signed in but no readable profile: show an error. Redirecting to /login would loop,
  // because the proxy sends signed-in users away from /login.
  if (!profile) throw new Error("Your profile could not be loaded.");
  if (allowed && !allowed.includes(profile.role)) redirect("/dashboard");
  return profile;
}
