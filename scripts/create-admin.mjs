// Creates (or promotes) the first admin.
// Usage: node --env-file=.env.local scripts/create-admin.mjs
// Needs in .env.local: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, email, ADMIN_PASSWORD
import { createClient } from "@supabase/supabase-js";

const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, email, ADMIN_PASSWORD: password } = process.env;
if (!url || !key || !email || !password) {
  console.error("Missing one of: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, email, ADMIN_PASSWORD");
  process.exit(1);
}
const admin = createClient(url, key, { auth: { persistSession: false } });

let { data, error } = await admin.auth.admin.createUser({
  email, password, email_confirm: true, user_metadata: { full_name: "Admin" },
});
if (error && !/already/i.test(error.message)) { console.error(error.message); process.exit(1); }

const { error: e2, count } = await admin.from("profiles").update({ role: "admin" }, { count: "exact" }).eq("email", email);
if (e2 || !count) { console.error(e2?.message ?? "profile not found"); process.exit(1); }
console.log(`${email} is now an admin.`);
