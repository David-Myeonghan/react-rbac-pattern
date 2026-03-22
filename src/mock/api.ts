import type { AuthPayload } from '../rbac/types';
import { ROLES } from '../config/roles';
import { PERMISSION_MAP } from '../config/permissions';
import { getRolePermissionIds } from './store';

const MOCK_USERS: Record<string, { id: string; name: string; email: string }> = {
  buyer: { id: 'u1', name: 'Alice Kim', email: 'alice@example.com' },
  seller: { id: 'u2', name: 'Bob Park', email: 'bob@example.com' },
  premium_seller: { id: 'u3', name: 'Carol Lee', email: 'carol@example.com' },
  admin: { id: 'u4', name: 'David Choi', email: 'david@example.com' },
};

// Simulates network delay
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockLogin(roleId: string): Promise<AuthPayload> {
  await delay(400);

  const role = ROLES.find((r) => r.id === roleId);
  if (!role) throw new Error(`Unknown role: ${roleId}`);

  const user = MOCK_USERS[roleId] ?? { id: 'u0', name: 'Unknown', email: 'unknown@example.com' };

  const permissionIds = getRolePermissionIds(roleId);
  const permissions = permissionIds
    .map((id) => PERMISSION_MAP.get(id))
    .filter(Boolean) as AuthPayload['permissions'];

  return { user, role, permissions };
}
