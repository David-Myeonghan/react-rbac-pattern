import { ShieldOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../rbac';

export function UnauthorizedPage() {
  const role = useAuthStore((s) => s.role);
  const navigate = useNavigate();

  return (
    <div className="unauthorized-page">
      <ShieldOff size={64} />
      <h1>Access Denied</h1>
      <p>You don't have permission to view this page.</p>
      <button
        className="btn btn-primary"
        onClick={() => navigate(role?.defaultRedirect ?? '/dashboard')}
      >
        Go to Dashboard
      </button>
    </div>
  );
}
