export type NavItem = {
  label: string;
  path: string;
  permissionId: string;
  icon: string; // Lucide icon name
  section?: string;
};

export const NAVIGATION: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', permissionId: 'dashboard:view', icon: 'LayoutDashboard', section: 'Main' },
  { label: 'Orders', path: '/orders', permissionId: 'orders:list', icon: 'ShoppingCart', section: 'Main' },
  { label: 'Products', path: '/products', permissionId: 'products:list', icon: 'Package', section: 'Main' },
  { label: 'Analytics', path: '/analytics', permissionId: 'analytics:view', icon: 'BarChart3', section: 'Main' },
  { label: 'Settings', path: '/settings', permissionId: 'org:read', icon: 'Settings', section: 'System' },
  { label: 'Users', path: '/users', permissionId: 'users:list', icon: 'Users', section: 'System' },
  { label: 'Permissions', path: '/admin/permissions', permissionId: 'permissions:manage', icon: 'Shield', section: 'Admin' },
];
