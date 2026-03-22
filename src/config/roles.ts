import type { Role } from '../rbac/types';

export const ROLES: Role[] = [
  { id: 'buyer', label: 'Buyer', defaultRedirect: '/dashboard' },
  { id: 'seller', label: 'Seller', defaultRedirect: '/dashboard' },
  { id: 'premium_seller', label: 'Premium Seller', defaultRedirect: '/dashboard' },
  { id: 'admin', label: 'Admin', defaultRedirect: '/dashboard' },
];

// Default role → permission ID mapping (server-side source of truth simulation)
export const DEFAULT_ROLE_PERMISSIONS: Record<string, string[]> = {
  buyer: [
    'dashboard:view',
    'orders:list',
    'orders:create',
    'org:read',
  ],
  seller: [
    'dashboard:view',
    'orders:list',
    'orders:create',
    'products:list',
    'products:write',
    'org:read',
  ],
  premium_seller: [
    'dashboard:view',
    'orders:list',
    'orders:create',
    'orders:cancel',
    'products:list',
    'products:write',
    'analytics:view',
    'analytics:export',
    'org:read',
    'org:write',
  ],
  admin: [
    'dashboard:view',
    'orders:list',
    'orders:create',
    'orders:cancel',
    'products:list',
    'products:write',
    'analytics:view',
    'analytics:export',
    'org:read',
    'org:write',
    'users:list',
    'users:write',
    'permissions:manage',
  ],
};
