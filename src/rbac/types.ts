export type Permission = {
  id: string;
  label: string;
  clientPath?: string;
};

export type Role = {
  id: string;
  label: string;
  defaultRedirect: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
};

export type AuthPayload = {
  user: User;
  role: Role;
  permissions: Permission[];
};

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  status: AuthStatus;
  user: User | null;
  role: Role | null;
  permissions: Permission[];
  login: (roleId: string) => Promise<void>;
  logout: () => void;
  updatePermissions: (permissions: Permission[]) => void;
};
