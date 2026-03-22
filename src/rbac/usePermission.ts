import { useMemo } from 'react';
import { useAuthStore } from './store';
import type { Permission } from './types';

export function usePermission() {
  const permissions = useAuthStore((s) => s.permissions);

  return useMemo(() => {
    // O(1) lookup via Set
    const permissionSet = new Set(permissions.map((p) => p.id));

    const pagePermissions = permissions.filter((p) => p.clientPath);
    const featurePermissions = permissions.filter((p) => !p.clientPath);
    const accessiblePaths = pagePermissions.map((p) => p.clientPath!);

    return {
      hasPermission: (id: string): boolean => permissionSet.has(id),

      hasAllPermissions: (ids: string[]): boolean =>
        ids.every((id) => permissionSet.has(id)),

      hasAnyPermission: (ids: string[]): boolean =>
        ids.some((id) => permissionSet.has(id)),

      accessiblePaths,
      pagePermissions,
      featurePermissions,
    };
  }, [permissions]);
}

// Standalone selector for use outside React components
export function getPermissionSet(permissions: Permission[]): Set<string> {
  return new Set(permissions.map((p) => p.id));
}
