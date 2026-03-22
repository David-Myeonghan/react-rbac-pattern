import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  Users,
  Shield,
} from 'lucide-react';
import { usePermission } from '../rbac';
import { NAVIGATION } from '../config/navigation';

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  LayoutDashboard,
  ShoppingCart,
  Package,
  BarChart3,
  Settings,
  Users,
  Shield,
};

export function Sidebar() {
  const { hasPermission } = usePermission();

  // Filter navigation by permission — no role checks, no hardcoded paths
  const visibleItems = NAVIGATION.filter((item) => hasPermission(item.permissionId));

  // Group by section
  const sections = new Map<string, typeof visibleItems>();
  for (const item of visibleItems) {
    const section = item.section ?? 'Other';
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section)!.push(item);
  }

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <Shield size={24} />
        <span>RBAC</span>
      </div>
      {[...sections.entries()].map(([section, items]) => (
        <div key={section} className="sidebar-section">
          <div className="sidebar-section-label">{section}</div>
          {items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
                }
              >
                {Icon && <Icon size={18} />}
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
