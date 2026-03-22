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

---

# react-rbac-pattern (한국어)

React 앱을 위한 이상적인 RBAC(역할 기반 접근 제어) 패턴 레퍼런스 구현체.

## 아키텍처

### 핵심 원칙: 컴포넌트는 role을 절대 모른다

```
서버 (role → permissions)  →  클라이언트 (permissions만)  →  UI (permission 체크)
```

서버가 `role → permissions` 변환을 처리하고, 클라이언트에는 `Permission[]`만 전달한다. 모든 UI 판단은 permission 기반이며, role 플래그(`isBuyer`, `isAdmin`)는 컴포넌트 코드에 노출되지 않는다.

### Permission 이중 용도 (`clientPath`)

각 permission에 선택적 `clientPath` 필드가 있다:

| `clientPath` | 용도 | 예시 |
|---|---|---|
| 있음 | **페이지 접근** — 사이드바 노출 + 라우트 가드 | `{ id: 'orders:list', clientPath: '/orders' }` |
| 없음 | **기능 제어** — 버튼/액션 show/hide | `{ id: 'orders:create' }` |

하나의 `Permission[]` 배열로 페이지 접근과 기능 권한을 통합 관리한다.

### 주요 설계 결정

| 결정 | 이유 |
|---|---|
| Context/Recoil 대신 **Zustand** | ~1KB, Provider 불필요, 셀렉터 기반 리렌더 최적화 |
| `Set<string>`으로 **O(1) lookup** | 매 렌더마다 permission 체크; `Set.has()`가 `Array.includes()`보다 빠름 |
| **`PermissionGate`** 컴포넌트 | 흩어진 `if`문 대신 선언적 권한 체크 |
| **`PrivateRoute`** + Outlet | role이 아닌 permission만 체크하는 라우트 가드 |
| **Config만 교체** | `src/config/`만 바꾸면 다른 서비스에 적용 가능 |

## 파일 구조

```
src/
├── rbac/                   # 프로젝트 독립적 RBAC 라이브러리
│   ├── types.ts            # Permission, Role, AuthState 타입
│   ├── store.ts            # Zustand 인증 스토어
│   ├── usePermission.ts    # O(1) 권한 체크, 경로 계산
│   ├── PermissionGate.tsx  # 선언적 <PermissionGate> 래퍼
│   ├── PrivateRoute.tsx    # Outlet 기반 라우트 가드
│   └── index.ts            # barrel export
├── config/                 # 서비스별 설정 (교체하여 재사용)
│   ├── permissions.ts      # 전체 permission 레지스트리
│   ├── roles.ts            # role 정의 + 기본 매핑
│   └── navigation.ts       # 메뉴 구조 (permission으로 필터링)
├── mock/                   # 모의 백엔드
├── components/             # 레이아웃 쉘, 사이드바, 헤더
└── pages/                  # 데모 페이지
```

## 사용법

### `usePermission` 훅

```tsx
const { hasPermission, hasAllPermissions, hasAnyPermission } = usePermission();

// 단일 체크
if (hasPermission('orders:create')) { /* ... */ }

// AND — 모두 필요
if (hasAllPermissions(['org:read', 'org:write'])) { /* ... */ }

// OR — 하나만 있으면 됨
if (hasAnyPermission(['admin:manage', 'org:write'])) { /* ... */ }
```

### `<PermissionGate>`

```tsx
// 단일 permission
<PermissionGate permission="orders:create">
  <button>주문 생성</button>
</PermissionGate>

// AND 모드
<PermissionGate allOf={["org:read", "org:write"]}>
  <button>조직 설정 수정</button>
</PermissionGate>

// OR 모드 + fallback
<PermissionGate anyOf={["admin:manage", "org:write"]} fallback={<span>읽기 전용</span>}>
  <button>저장</button>
</PermissionGate>
```

### `<PrivateRoute>`

```tsx
// 인증만 체크 (permission 없이)
<Route element={<PrivateRoute />}>
  <Route path="/dashboard" element={<DashboardPage />} />
</Route>

// 특정 permission 필요
<Route element={<PrivateRoute entryPermission="products:list" />}>
  <Route path="/products" element={<ProductsPage />} />
</Route>
```

## 데모 역할

| 역할 | 페이지 접근 | 기능 권한 |
|---|---|---|
| **Buyer** | Dashboard, Orders, Settings | orders:create, org:read |
| **Seller** | + Products | + products:write |
| **Premium Seller** | + Analytics | + analytics:export, orders:cancel, org:write |
| **Admin** | 전체 페이지 | 전체 기능 + permissions:manage |

### 핵심 데모 포인트

1. **Settings 페이지** — `org:read`로 페이지 접근, `org:write` 없으면 폼 비활성화(읽기 전용)
2. **Permission 매트릭스** (Admin) — 전체 role x permission 체크박스 토글, 실시간 반영
3. **사이드바** — permission 기반 자동 필터링, 하드코딩된 경로 없음

## 시작하기

```bash
npm install
npm run dev
```

## 기술 스택

- React 19 + TypeScript + Vite
- React Router v7
- Zustand
- Lucide React
- Plain CSS (nesting, color-mix(), :has())
