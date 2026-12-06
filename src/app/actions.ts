"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  loginSchema,
  createUserSchema,
  updateRoleSchema,
  type ActionState,
} from "@/lib/validations/auth";

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.message };

  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function updateUserRole(formData: FormData) {
  const admin = await requireRole(["admin"]);
  const parsed = updateRoleSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;
  // Prevent an admin from demoting themselves and locking everyone out.
  if (parsed.data.userId === admin.id) return;

  const supabase = await createClient();
  await supabase.from("profiles").update({ role: parsed.data.role }).eq("id", parsed.data.userId);
  revalidatePath("/dashboard/users");
}

export async function createUser(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireRole(["admin"]);
  const parsed = createUserSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { full_name, email, password, role } = parsed.data;
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name },
  });
  if (error || !data.user) return { error: error?.message ?? "Could not create user" };

  // The signup trigger creates the profile as 'employee'; elevate if requested.
  if (role !== "employee") {
    const { error: roleError } = await admin.from("profiles").update({ role }).eq("id", data.user.id);
    if (roleError) return { error: `User created but role update failed: ${roleError.message}` };
  }
  revalidatePath("/dashboard/users");
  return { message: `Created ${email} as ${role}.` };
}
