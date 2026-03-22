import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from './store';
import { usePermission } from './usePermission';

type PrivateRouteProps = {
  /** If set, user must have this permission to access child routes */
  entryPermission?: string;
};

export function PrivateRoute({ entryPermission }: PrivateRouteProps) {
  const status = useAuthStore((s) => s.status);
  const role = useAuthStore((s) => s.role);
  const { hasPermission } = usePermission();

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="loading-screen">
        <div className="spinner" />
      </div>
    );
  }

  if (status !== 'authenticated') {
    return <Navigate to="/login" replace />;
  }

  // Permission check — role is never inspected here
  if (entryPermission && !hasPermission(entryPermission)) {
    return <Navigate to={role?.defaultRedirect ?? '/dashboard'} replace />;
  }

  return <Outlet />;
}
