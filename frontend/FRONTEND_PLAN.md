# Frontend Implementation Plan
**Tech Stack:** React 19, Vite, shadcn/ui, Tailwind v4

## Project Overview
Small, fast-to-build application leveraging existing starter template with comprehensive UI components and API infrastructure.

## Phase 1: Core Layout & Navigation
### Components to Implement:
- **Layout** (`src/components/layout/`)
  - `AppLayout.tsx` - Main app wrapper with sidebar
  - `Header.tsx` - Top navigation bar
  - `Sidebar.tsx` - Navigation sidebar (uses existing `sidebar.tsx`)
- **Navigation** (`src/components/navigation/`)
  - `NavMenu.tsx` - Main navigation items
  - `UserMenu.tsx` - User dropdown menu

### Utils & Types:
- `src/types/navigation.ts` - Navigation item types
- Update `src/lib/constants.ts` - Add navigation constants

## Phase 2: Authentication Pages
### Pages (`src/pages/auth/`):
- `LoginPage.tsx` - Login form with validation
- `SignupPage.tsx` - Registration form
- `ForgotPasswordPage.tsx` - Password reset

### Components (`src/components/auth/`):
- `LoginForm.tsx` - Form component using `react-hook-form`
- `SignupForm.tsx` - Registration form component
- `AuthGuard.tsx` - Route protection wrapper

### API Integration:
- Update `src/services/auth.ts` - Login/signup endpoints
- `src/hooks/useAuth.ts` - Authentication hook using TanStack Query

## Phase 3: Dashboard & Data Display
### Pages (`src/pages/`):
- `DashboardPage.tsx` - Main dashboard with cards and stats
- `ProfilePage.tsx` - User profile management

### Components (`src/components/dashboard/`):
- `StatsCard.tsx` - Metric display cards
- `RecentActivity.tsx` - Activity feed component
- `QuickActions.tsx` - Action buttons grid

### API & Data:
- `src/services/dashboard.ts` - Dashboard data endpoints
- `src/hooks/useDashboard.ts` - Dashboard data fetching
- `src/types/dashboard.ts` - Dashboard data types

## Phase 4: CRUD Operations
### Pages (`src/pages/items/`):
- `ItemsListPage.tsx` - Table with pagination
- `ItemDetailPage.tsx` - Single item view
- `CreateItemPage.tsx` - Create/edit form

### Components (`src/components/items/`):
- `ItemsTable.tsx` - Data table with sorting/filtering
- `ItemForm.tsx` - Create/edit form component
- `ItemCard.tsx` - Card display for items
- `ItemActions.tsx` - Action buttons (edit/delete)

### API & Hooks:
- `src/services/items.ts` - CRUD API endpoints
- `src/hooks/useItems.ts` - Items CRUD operations
- `src/types/item.ts` - Item data types

## Phase 5: Settings & Configuration
### Pages (`src/pages/settings/`):
- `SettingsPage.tsx` - Settings main page with tabs
- `AccountSettings.tsx` - Account preferences
- `NotificationSettings.tsx` - Notification preferences

### Components (`src/components/settings/`):
- `SettingsForm.tsx` - Settings form wrapper
- `PreferenceToggle.tsx` - Toggle switches for settings

## Common Utilities & Features

### Shared Components (`src/components/common/`):
- `PageHeader.tsx` - Consistent page headers
- `LoadingSpinner.tsx` - Loading states
- `EmptyState.tsx` - Empty data states
- `ErrorBoundary.tsx` - Error handling wrapper

### Utilities (`src/lib/`):
- `validations.ts` - Zod schemas for forms
- `formatters.ts` - Data formatting helpers
- `permissions.ts` - User permission utilities

### Hooks (`src/hooks/`):
- `useLocalStorage.ts` - Local storage management
- `useDebounce.ts` - Debounced input handling
- `usePagination.ts` - Pagination logic

## Routing Structure
```
/ - Dashboard (protected)
/login - Login page
/signup - Signup page
/items - Items list (protected)
/items/:id - Item detail (protected)
/items/new - Create item (protected)
/profile - User profile (protected)
/settings - Settings page (protected)
```

## API Endpoints Required
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/refresh-tokens` - Token refresh (already implemented)
- `GET /dashboard/stats` - Dashboard metrics
- `GET /items` - List items (paginated)
- `GET /items/:id` - Get item details
- `POST /items` - Create item
- `PUT /items/:id` - Update item
- `DELETE /items/:id` - Delete item
- `GET /profile` - User profile
- `PUT /profile` - Update profile

## Implementation Order
1. **Phase 1** - Setup routing and basic layout
2. **Phase 2** - Implement authentication flow
3. **Phase 3** - Build dashboard with basic data display
4. **Phase 4** - Add CRUD functionality for main entities
5. **Phase 5** - Polish with settings and preferences

## Existing Assets Leveraged
- shadcn/ui components (form, table, card, button, etc.)
- TanStack Query for API state management
- React Router v7 for navigation
- Zod for form validation
- Axios with auth interceptors
- Comprehensive TypeScript setup