import { Plus, X } from 'lucide-react';
import { PermissionGate } from '../rbac';

const MOCK_ORDERS = [
  { id: 'ORD-001', item: 'Widget A', status: 'Delivered', amount: '$120.00' },
  { id: 'ORD-002', item: 'Widget B', status: 'Processing', amount: '$85.50' },
  { id: 'ORD-003', item: 'Gadget C', status: 'Pending', amount: '$210.00' },
  { id: 'ORD-004', item: 'Part D', status: 'Shipped', amount: '$45.00' },
];

export function OrdersPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Orders</h1>
        <PermissionGate permission="orders:create">
          <button className="btn btn-primary">
            <Plus size={16} /> New Order
          </button>
        </PermissionGate>
      </div>

      <div className="info-box">
        <strong>Permission Demo:</strong>{' '}
        The "New Order" button requires <code>orders:create</code>.{' '}
        The "Cancel" action requires <code>orders:cancel</code>.{' '}
        Try different roles to see the difference.
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Item</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_ORDERS.map((order) => (
            <tr key={order.id}>
              <td className="cell-mono">{order.id}</td>
              <td>{order.item}</td>
              <td>
                <span className={`status-badge status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>
              <td className="cell-mono">{order.amount}</td>
              <td>
                <PermissionGate
                  permission="orders:cancel"
                  fallback={<span className="text-muted">—</span>}
                >
                  <button className="btn btn-sm btn-danger">
                    <X size={14} /> Cancel
                  </button>
                </PermissionGate>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
