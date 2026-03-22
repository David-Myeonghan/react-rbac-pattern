import { UserPlus } from 'lucide-react';
import { PermissionGate } from '../rbac';

const MOCK_USERS = [
  { id: 'u1', name: 'Alice Kim', email: 'alice@example.com', role: 'Buyer', active: true },
  { id: 'u2', name: 'Bob Park', email: 'bob@example.com', role: 'Seller', active: true },
  { id: 'u3', name: 'Carol Lee', email: 'carol@example.com', role: 'Premium Seller', active: true },
  { id: 'u4', name: 'David Choi', email: 'david@example.com', role: 'Admin', active: true },
  { id: 'u5', name: 'Eve Yoon', email: 'eve@example.com', role: 'Buyer', active: false },
];

export function UsersPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Users</h1>
        <PermissionGate permission="users:write">
          <button className="btn btn-primary">
            <UserPlus size={16} /> Add User
          </button>
        </PermissionGate>
      </div>

      <div className="info-box">
        <strong>Permission Demo:</strong>{' '}
        Page access requires <code>users:list</code>. User management requires <code>users:write</code>.
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_USERS.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td className="cell-mono">{u.email}</td>
              <td>{u.role}</td>
              <td>
                <span className={`status-badge ${u.active ? 'status-active' : 'status-inactive'}`}>
                  {u.active ? 'Active' : 'Inactive'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
