import { Download } from 'lucide-react';
import { PermissionGate } from '../rbac';

export function AnalyticsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Analytics</h1>
        <PermissionGate permission="analytics:export">
          <button className="btn btn-primary">
            <Download size={16} /> Export CSV
          </button>
        </PermissionGate>
      </div>

      <div className="info-box">
        <strong>Permission Demo:</strong>{' '}
        Page access requires <code>analytics:view</code>.{' '}
        The export button requires <code>analytics:export</code>.
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Revenue</h3>
          <div className="analytics-value">$48,250</div>
          <div className="analytics-chart">
            {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="analytics-card">
          <h3>Orders</h3>
          <div className="analytics-value">1,284</div>
          <div className="analytics-chart">
            {[55, 70, 45, 85, 60, 75, 95].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="analytics-card">
          <h3>Conversion</h3>
          <div className="analytics-value">3.2%</div>
          <div className="analytics-chart">
            {[30, 40, 55, 35, 60, 50, 65].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
