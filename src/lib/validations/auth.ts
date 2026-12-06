import { z } from "zod";
import { ROLES } from "@/lib/roles";

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const createUserSchema = z.object({
  full_name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(ROLES),
});

export const updateRoleSchema = z.object({
  userId: z.uuid(),
  role: z.enum(ROLES),
});

export type ActionState = { error?: string; message?: string } | undefined;
