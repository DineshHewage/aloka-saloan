import { Role, Permission } from "@/app/generated/prisma/client";

// What each role can do by default. To change this, edit here only.
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [Permission.ALL],
  STAFF: [
    Permission.READ_SERVICE,
    Permission.READ_APPOINTMENT,
    Permission.UPDATE_APPOINTMENT,
  ],
  CUSTOMER: [
    Permission.READ_SERVICE,
    Permission.CREATE_APPOINTMENT,
    Permission.READ_APPOINTMENT,
  ],
};
// Does this user have the needed permission?
// Sources: the defaults of their role + any extras stored on the user.
export function hasPermission(
  user: { role: Role; permissions: Permission[] },
  needed: Permission,
): boolean {
  const allowed = [...ROLE_PERMISSIONS[user.role], ...(user.permissions ?? [])];
  return allowed.includes(Permission.ALL) || allowed.includes(needed);
}
