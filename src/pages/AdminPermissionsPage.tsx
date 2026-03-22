import { useState, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { PERMISSIONS } from '../config/permissions';
import { ROLES } from '../config/roles';
import { getAllRolePermissions, toggleRolePermission } from '../mock/store';
import { useAuthStore } from '../rbac';
import { mockLogin } from '../mock/api';

export function AdminPermissionsPage() {
  const [matrix, setMatrix] = useState(() => getAllRolePermissions());
  const currentRole = useAuthStore((s) => s.role);
  const updatePermissions = useAuthStore((s) => s.updatePermissions);

  const handleToggle = useCallback((roleId: string, permissionId: string) => {
    toggleRolePermission(roleId, permissionId);
    setMatrix(getAllRolePermissions());
  }, []);

  const handleReloadMyPermissions = useCallback(async () => {
    if (!currentRole) return;
    const payload = await mockLogin(currentRole.id);
    updatePermissions(payload.permissions);
  }, [currentRole, updatePermissions]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Permission Matrix</h1>
        <button className="btn btn-primary" onClick={handleReloadMyPermissions}>
          <RefreshCw size={16} /> Reload My Permissions
        </button>
      </div>

      <div className="info-box info-box--highlight">
        <strong>Admin Demo:</strong>{' '}
        Toggle any permission for any role. Then click "Reload My Permissions"
        (or re-login as that role) to see the changes take effect across the entire app.
      </div>

      <div className="matrix-container">
        <table className="matrix-table">
          <thead>
            <tr>
              <th className="matrix-header-permission">Permission</th>
              <th className="matrix-header-type">Type</th>
              {ROLES.map((role) => (
                <th key={role.id} className="matrix-header-role">
                  {role.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSIONS.map((perm) => (
              <tr key={perm.id}>
                <td className="matrix-cell-permission">
                  <code>{perm.id}</code>
                  <span className="matrix-cell-label">{perm.label}</span>
                </td>
                <td className="matrix-cell-type">
                  <span className={`type-badge ${perm.clientPath ? 'type-page' : 'type-feature'}`}>
                    {perm.clientPath ? 'Page' : 'Feature'}
                  </span>
                </td>
                {ROLES.map((role) => {
                  const hasIt = matrix[role.id]?.includes(perm.id) ?? false;
                  return (
                    <td key={role.id} className="matrix-cell-toggle">
                      <button
                        className={`toggle-btn ${hasIt ? 'toggle-on' : 'toggle-off'}`}
                        onClick={() => handleToggle(role.id, perm.id)}
                      >
                        {hasIt ? '✓' : '—'}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
