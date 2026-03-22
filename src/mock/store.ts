import { DEFAULT_ROLE_PERMISSIONS } from '../config/roles';

// Mutable server-side role→permission mapping
// Deep clone so mutations don't affect the original
const rolePermissions: Record<string, string[]> = JSON.parse(
  JSON.stringify(DEFAULT_ROLE_PERMISSIONS),
);

export function getRolePermissionIds(roleId: string): string[] {
  return rolePermissions[roleId] ?? [];
}

export function setRolePermissionIds(roleId: string, permissionIds: string[]): void {
  rolePermissions[roleId] = [...permissionIds];
}

export function toggleRolePermission(roleId: string, permissionId: string): boolean {
  const current = rolePermissions[roleId] ?? [];
  const idx = current.indexOf(permissionId);
  if (idx >= 0) {
    current.splice(idx, 1);
    rolePermissions[roleId] = current;
    return false; // removed
  } else {
    current.push(permissionId);
    rolePermissions[roleId] = current;
    return true; // added
  }
}

export function getAllRolePermissions(): Record<string, string[]> {
  return JSON.parse(JSON.stringify(rolePermissions));
}
