export const ROLES = {
  SUPER_ADMIN: "super_admin",
  BRANCH_ADMIN: "branch_admin",
  MANAGER: "manager",
  HR: "hr",
  VIEWER: "viewer",
} as const;

export type RoleKey = (typeof ROLES)[keyof typeof ROLES];
