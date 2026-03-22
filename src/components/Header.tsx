import { LogOut, User } from 'lucide-react';
import { useAuthStore } from '../rbac';

export function Header() {
  const user = useAuthStore((s) => s.user);
  const role = useAuthStore((s) => s.role);
  const logout = useAuthStore((s) => s.logout);

  return (
    <header className="header">
      <div className="header-title">RBAC Pattern Demo</div>
      <div className="header-right">
        <div className="header-user">
          <User size={16} />
          <span>{user?.name}</span>
          <span className="header-role-badge">{role?.label}</span>
        </div>
        <button className="header-logout" onClick={logout}>
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}
