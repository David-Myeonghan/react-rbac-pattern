import type { Permission } from '../rbac/types';

// Permission registry: clientPath present → page access, absent → feature control
export const PERMISSIONS: Permission[] = [
  // Dashboard — accessible to all authenticated users
  { id: 'dashboard:view', label: 'View Dashboard', clientPath: '/dashboard' },

  // Orders
  { id: 'orders:list', label: 'View Orders', clientPath: '/orders' },
  { id: 'orders:create', label: 'Create Order' },
  { id: 'orders:cancel', label: 'Cancel Order' },

  // Products
  { id: 'products:list', label: 'View Products', clientPath: '/products' },
  { id: 'products:write', label: 'Edit Products' },

  // Analytics
  { id: 'analytics:view', label: 'View Analytics', clientPath: '/analytics' },
  { id: 'analytics:export', label: 'Export Analytics' },

  // Organization / Settings
  { id: 'org:read', label: 'View Settings', clientPath: '/settings' },
  { id: 'org:write', label: 'Edit Settings' },

  // User management
  { id: 'users:list', label: 'View Users', clientPath: '/users' },
  { id: 'users:write', label: 'Manage Users' },

  // Admin
  { id: 'permissions:manage', label: 'Manage Permissions', clientPath: '/admin/permissions' },
];

export const PERMISSION_MAP = new Map(PERMISSIONS.map((p) => [p.id, p]));
