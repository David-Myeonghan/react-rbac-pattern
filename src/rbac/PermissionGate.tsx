import type { ReactNode } from 'react';
import { usePermission } from './usePermission';

type PermissionGateProps = {
  /** Single permission check */
  permission?: string;
  /** All permissions required (AND) */
  allOf?: string[];
  /** Any permission sufficient (OR) */
  anyOf?: string[];
  /** Shown when permission denied */
  fallback?: ReactNode;
  children: ReactNode;
};

export function PermissionGate({
  permission,
  allOf,
  anyOf,
  fallback = null,
  children,
}: PermissionGateProps) {
  const { hasPermission, hasAllPermissions, hasAnyPermission } = usePermission();

  let granted = false;

  if (permission) {
    granted = hasPermission(permission);
  } else if (allOf) {
    granted = hasAllPermissions(allOf);
  } else if (anyOf) {
    granted = hasAnyPermission(anyOf);
  }

  return granted ? <>{children}</> : <>{fallback}</>;
}
