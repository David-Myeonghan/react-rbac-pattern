import { Navigate } from 'react-router-dom';
import { Shield, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../rbac';
import { ROLES } from '../config/roles';
import { DEFAULT_ROLE_PERMISSIONS } from '../config/roles';

export function LoginPage() {
  const status = useAuthStore((s) => s.status);
  const login = useAuthStore((s) => s.login);

  if (status === 'authenticated') {
    return <Navigate to="/dashboard" replace />;
  }

  const isLoading = status === 'loading';

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <Shield size={40} />
          <h1>RBAC Pattern Demo</h1>
          <p>Select a role to explore permission-based access control</p>
        </div>
        <div className="login-roles">
          {ROLES.map((role) => {
            const permCount = DEFAULT_ROLE_PERMISSIONS[role.id]?.length ?? 0;
            return (
              <button
                key={role.id}
                className="login-role-btn"
                onClick={() => login(role.id)}
                disabled={isLoading}
              >
                <div className="login-role-info">
                  <span className="login-role-label">{role.label}</span>
                  <span className="login-role-meta">{permCount} permissions</span>
                </div>
                <ChevronRight size={18} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
