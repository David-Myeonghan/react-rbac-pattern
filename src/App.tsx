import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PrivateRoute } from './rbac';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './components/LoginPage';
import { UnauthorizedPage } from './components/UnauthorizedPage';
import { DashboardPage } from './pages/DashboardPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProductsPage } from './pages/ProductsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { UsersPage } from './pages/UsersPage';
import { AdminPermissionsPage } from './pages/AdminPermissionsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Authenticated routes with layout shell */}
        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            {/* Dashboard — all authenticated users */}
            <Route element={<PrivateRoute entryPermission="dashboard:view" />}>
              <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

            {/* Orders */}
            <Route element={<PrivateRoute entryPermission="orders:list" />}>
              <Route path="/orders" element={<OrdersPage />} />
            </Route>

            {/* Products — seller+ */}
            <Route element={<PrivateRoute entryPermission="products:list" />}>
              <Route path="/products" element={<ProductsPage />} />
            </Route>

            {/* Analytics — premium seller+ */}
            <Route element={<PrivateRoute entryPermission="analytics:view" />}>
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>

            {/* Settings — org:read for page, org:write for editing */}
            <Route element={<PrivateRoute entryPermission="org:read" />}>
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            {/* Users — admin */}
            <Route element={<PrivateRoute entryPermission="users:list" />}>
              <Route path="/users" element={<UsersPage />} />
            </Route>

            {/* Admin permission matrix */}
            <Route element={<PrivateRoute entryPermission="permissions:manage" />}>
              <Route path="/admin/permissions" element={<AdminPermissionsPage />} />
            </Route>
          </Route>
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
