# react-rbac-pattern

A reference implementation of an ideal Role-Based Access Control (RBAC) pattern for React applications.

## Architecture

### Core Principle: Components Never Know About Roles

```
Server (role → permissions)  →  Client (permissions only)  →  UI (permission checks)
```

The server resolves `role → permissions` and sends only `Permission[]` to the client. Every UI decision is based on permissions — **no role flags** (`isBuyer`, `isAdmin`) leak into component code.

### Permission Dual Purpose (via `clientPath`)

Each permission has an optional `clientPath` field:

| `clientPath` | Purpose | Example |
|---|---|---|
| Present | **Page access** — sidebar visibility + route guard | `{ id: 'orders:list', clientPath: '/orders' }` |
| Absent | **Feature control** — button/action show/hide | `{ id: 'orders:create' }` |

One `Permission[]` array drives the entire UI — no separate page-access and feature-access systems.

### Key Design Decisions

| Decision | Why |
|---|---|
| **Zustand** over Context/Recoil | ~1KB, no Provider needed, selector-based re-render optimization |
| **O(1) lookup** via `Set<string>` | Permissions checked on every render; `Set.has()` > `Array.includes()` |
| **`PermissionGate` component** | Declarative permission checks instead of scattered `if` statements |
| **`PrivateRoute` with Outlet** | Route guards that check permissions, never roles |
| **Config-only customization** | Swap `src/config/` to adapt for any service |

## File Structure

```
src/
├── rbac/                   # Framework-agnostic RBAC library
│   ├── types.ts            # Permission, Role, AuthState types
│   ├── store.ts            # Zustand auth store
│   ├── usePermission.ts    # O(1) permission checks, path computation
│   ├── PermissionGate.tsx  # Declarative <PermissionGate> wrapper
│   ├── PrivateRoute.tsx    # Outlet-based route guard
│   └── index.ts            # Barrel export
├── config/                 # Service-specific config (swap to reuse)
│   ├── permissions.ts      # Permission registry
│   ├── roles.ts            # Role definitions + default mappings
│   └── navigation.ts       # Menu structure (permission-filtered)
├── mock/                   # Simulated backend
├── components/             # Layout shell, sidebar, header
└── pages/                  # Demo pages
```

## Usage

### `usePermission` Hook

```tsx
const { hasPermission, hasAllPermissions, hasAnyPermission } = usePermission();

// Single check
if (hasPermission('orders:create')) { /* ... */ }

// AND — all required
if (hasAllPermissions(['org:read', 'org:write'])) { /* ... */ }

// OR — any sufficient
if (hasAnyPermission(['admin:manage', 'org:write'])) { /* ... */ }
```

### `<PermissionGate>`

```tsx
// Single permission
<PermissionGate permission="orders:create">
  <button>Create Order</button>
</PermissionGate>

// AND mode
<PermissionGate allOf={["org:read", "org:write"]}>
  <button>Edit Organization</button>
</PermissionGate>

// OR mode with fallback
<PermissionGate anyOf={["admin:manage", "org:write"]} fallback={<span>Read-only</span>}>
  <button>Save</button>
</PermissionGate>
```

### `<PrivateRoute>`

```tsx
// Auth-only (no specific permission)
<Route element={<PrivateRoute />}>
  <Route path="/dashboard" element={<DashboardPage />} />
</Route>

// Permission-gated
<Route element={<PrivateRoute entryPermission="products:list" />}>
  <Route path="/products" element={<ProductsPage />} />
</Route>
```

## Demo Roles

| Role | Pages | Features |
|---|---|---|
| **Buyer** | Dashboard, Orders, Settings | orders:create, org:read |
| **Seller** | + Products | + products:write |
| **Premium Seller** | + Analytics | + analytics:export, orders:cancel, org:write |
| **Admin** | All pages | All features + permissions:manage |

### Key Demo Points

1. **Settings Page** — `org:read` grants page access; without `org:write`, the form is disabled (read-only)
2. **Permission Matrix** (Admin) — Full role × permission toggle grid with live updates
3. **Sidebar** — Pure permission-based filtering, zero hardcoded paths

## Getting Started

```bash
npm install
npm run dev
```

## Tech Stack

- React 19 + TypeScript + Vite
- React Router v7
- Zustand
- Lucide React
- Plain CSS (nesting, color-mix(), :has())
