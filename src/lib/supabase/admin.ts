import "server-only";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { env } from "@/lib/env";

const serviceKey = z.string().min(1, "SUPABASE_SERVICE_ROLE_KEY is not set");

/** Bypasses RLS. Server-only: never import from client components. */
export function createAdminClient() {
  return createClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    serviceKey.parse(process.env.SUPABASE_SERVICE_ROLE_KEY),
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
