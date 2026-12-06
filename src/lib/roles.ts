export const ROLES = ["employee", "manager", "admin"] as const;
export type Role = (typeof ROLES)[number];

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: Role;
  created_at: string;
};
