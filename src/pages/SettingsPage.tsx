import { Save } from 'lucide-react';
import { PermissionGate, usePermission } from '../rbac';

export function SettingsPage() {
  const { hasPermission } = usePermission();
  const canWrite = hasPermission('org:write');

  return (
    <div className="page">
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      <div className="info-box info-box--highlight">
        <strong>Key Demo — clientPath Dual Purpose:</strong><br />
        This page is accessible via <code>org:read</code> (has clientPath: "/settings").<br />
        But editing requires <code>org:write</code> (no clientPath — feature-only permission).<br />
        {canWrite
          ? '✓ You have org:write — form is editable.'
          : '✗ You lack org:write — form is read-only.'}
      </div>

      <div className="settings-form">
        <div className="form-section">
          <h2>Organization Profile</h2>
          <div className="form-group">
            <label>Organization Name</label>
            <input
              type="text"
              defaultValue="Acme Corp"
              disabled={!canWrite}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input
              type="email"
              defaultValue="admin@acme.com"
              disabled={!canWrite}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Timezone</label>
            <select disabled={!canWrite} className="form-input" defaultValue="UTC+9">
              <option>UTC+0</option>
              <option>UTC+9</option>
              <option>UTC-5</option>
              <option>UTC-8</option>
            </select>
          </div>
        </div>

        <div className="form-section">
          <h2>Notification Preferences</h2>
          <div className="form-group form-group--row">
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked disabled={!canWrite} />
              Email notifications
            </label>
          </div>
          <div className="form-group form-group--row">
            <label className="checkbox-label">
              <input type="checkbox" disabled={!canWrite} />
              SMS notifications
            </label>
          </div>
        </div>

        <PermissionGate
          permission="org:write"
          fallback={
            <div className="form-readonly-notice">
              You have read-only access to settings. Contact an admin for write access.
            </div>
          }
        >
          <button className="btn btn-primary">
            <Save size={16} /> Save Changes
          </button>
        </PermissionGate>
      </div>
    </div>
  );
}
