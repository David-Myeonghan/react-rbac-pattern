import { Edit, Trash2 } from 'lucide-react';
import { PermissionGate } from '../rbac';

const MOCK_PRODUCTS = [
  { id: 'P-001', name: 'Widget A', price: '$24.00', stock: 142 },
  { id: 'P-002', name: 'Widget B', price: '$17.10', stock: 58 },
  { id: 'P-003', name: 'Gadget C', price: '$42.00', stock: 200 },
  { id: 'P-004', name: 'Part D', price: '$9.00', stock: 1024 },
];

export function ProductsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Products</h1>
      </div>

      <div className="info-box">
        <strong>Permission Demo:</strong>{' '}
        Page access requires <code>products:list</code>.{' '}
        Edit/Delete actions require <code>products:write</code>.
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_PRODUCTS.map((product) => (
            <tr key={product.id}>
              <td className="cell-mono">{product.id}</td>
              <td>{product.name}</td>
              <td className="cell-mono">{product.price}</td>
              <td>{product.stock}</td>
              <td className="action-cell">
                <PermissionGate
                  permission="products:write"
                  fallback={<span className="text-muted">Read only</span>}
                >
                  <button className="btn btn-sm btn-ghost">
                    <Edit size={14} />
                  </button>
                  <button className="btn btn-sm btn-ghost">
                    <Trash2 size={14} />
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
