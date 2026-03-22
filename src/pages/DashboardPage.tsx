import { BarChart3, ShoppingCart, Package, Settings } from 'lucide-react';
import { PermissionGate, useAuthStore, usePermission } from '../rbac';

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { pagePermissions, featurePermissions } = usePermission();

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.name}</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-label">Page Permissions</span>
          <span className="stat-value">{pagePermissions.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Feature Permissions</span>
          <span className="stat-value">{featurePermissions.length}</span>
        </div>
      </div>

      <h2 className="section-title">Your Widgets</h2>
      <p className="section-desc">
        Each widget below is controlled by <code>&lt;PermissionGate&gt;</code>.
        Only visible widgets match your permissions.
      </p>

      <div className="widget-grid">
        <PermissionGate permission="orders:list">
          <div className="widget">
            <div className="widget-icon"><ShoppingCart size={20} /></div>
            <h3>Recent Orders</h3>
            <p>View and track your latest orders.</p>
          </div>
        </PermissionGate>

        <PermissionGate permission="products:list">
          <div className="widget">
            <div className="widget-icon"><Package size={20} /></div>
            <h3>Product Inventory</h3>
            <p>Manage your product catalog.</p>
          </div>
        </PermissionGate>

        <PermissionGate permission="analytics:view">
          <div className="widget">
            <div className="widget-icon"><BarChart3 size={20} /></div>
            <h3>Analytics Overview</h3>
            <p>Revenue trends and key metrics.</p>
          </div>
        </PermissionGate>

        <PermissionGate permission="org:write">
          <div className="widget">
            <div className="widget-icon"><Settings size={20} /></div>
            <h3>Quick Settings</h3>
            <p>Shortcuts to organization settings.</p>
          </div>
        </PermissionGate>
      </div>
    </div>
  );
}
