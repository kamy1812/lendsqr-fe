# Lendsqr Frontend Engineering Assessment

A production-quality React dashboard application built for the Lendsqr Frontend Engineering Assessment. Implements pixel-perfect UI based on the Figma design with full authentication, user management, filtering, pagination, and responsive layout.

---

## Live Demo

Deploy to Vercel in one click — see [Deployment](#deployment) below.

---

## Tech Stack

| Concern | Library |
|---|---|
| UI framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Routing | React Router DOM v6 |
| Server state | TanStack React Query v5 |
| Client state | Zustand v4 |
| Forms | React Hook Form v7 |
| HTTP | Axios |
| Styles | SCSS Modules |
| Testing | Jest + React Testing Library |
| Linting | ESLint + Prettier |

---

## Project Structure

```
src/
├── assets/              # Static assets (fonts, images)
├── components/
│   ├── Button/          # Polymorphic button with variants
│   ├── Input/           # Accessible input with show/hide password
│   ├── StatusBadge/     # Color-coded status pill
│   ├── Loader/          # Spinner + Skeleton + TableSkeleton
│   ├── EmptyState/      # Zero-results illustration
│   ├── ErrorState/      # Error illustration + retry
│   ├── Pagination/      # Page controls + size selector
│   ├── Navbar/          # Top nav with search, notifications, user menu
│   ├── Sidebar/         # Collapsible nav with section grouping
│   └── Table/           # FilterDropdown for column filtering
├── pages/
│   ├── Login/           # Auth form with validation
│   ├── Dashboard/       # Layout shell + stats home
│   ├── Users/           # Paginated filterable user table
│   └── UserDetails/     # Tabbed user profile
├── hooks/
│   ├── useUsers.ts      # React Query wrappers
│   └── useLocalStorage.ts
├── store/
│   ├── authStore.ts     # Zustand auth state
│   └── userStore.ts     # Zustand user/filter/pagination state
├── services/
│   └── api.ts           # Axios client + interceptors
├── utils/
│   ├── index.ts         # filterUsers, paginateUsers, formatDate…
│   └── mockData.ts      # 500-user generator (cached singleton)
├── routes/
│   ├── index.tsx        # Lazy-loaded route tree
│   └── ProtectedRoute.tsx
├── types/               # All TypeScript interfaces
├── constants/           # Routes, keys, nav items, status labels
└── styles/
    ├── variables.scss   # Design tokens (colors, spacing, type)
    ├── mixins.scss      # Responsive helpers, flex, focus-ring
    └── global.scss      # Reset, base, animations
```

---

## Setup

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Clone
git clone https://github.com/your-username/lendsqr-fe.git
cd lendsqr-fe

# Install dependencies
npm install

# Copy env
cp .env.example .env

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

**Login credentials (demo):** any valid email + password ≥ 6 characters (e.g. `admin@lendsqr.com` / `password123`).

### Other commands

```bash
npm run build      # Production build
npm run preview    # Preview production build locally
npm test           # Run Jest tests
npm run test:watch # Watch mode
npm run lint       # ESLint
npm run format     # Prettier
```

---

## Architecture Decisions

### Data Strategy — Client-side mock with React Query cache

Rather than hitting a real API, user data is generated deterministically by `generateMockUsers()` in `src/utils/mockData.ts`. The generator is a cached singleton so React Query fetches it once (simulating a 800 ms network delay) and the result lives in the query cache for 5 minutes. All filtering and pagination happen on the cached array — no extra network round-trips.

This mirrors the real-world pattern where you might fetch all pages up-front for a small-to-medium dataset and paginate client-side, reserving server-side pagination for datasets where network cost matters.

### State split: Zustand vs React Query

- **React Query** owns *server state* (the user list, loading/error signals).
- **Zustand** owns *UI state* (selected user, active filters, current page/size, auth).

Keeping them separate avoids manually synchronising cache invalidation with local state changes.

### Why no virtualisation for 500 records?

Virtualisation (e.g. `react-virtual`) renders only visible rows, trading simplicity for performance at large row counts. With **server-side** or **client-side pagination** at 10–100 rows per page, the DOM never holds more than 100 `<tr>` elements at once. Modern browsers handle this trivially. Virtualisation would add ~8 KB of JS, require fixed row heights, and break sticky headers — all downsides with no measurable upside at this scale. The README section in the assessment specifically invites this explanation.

### SCSS Modules + global design tokens

Each component has a co-located `.module.scss`. Variables and mixins live in `src/styles/` and are injected globally via Vite's `additionalData` so they're available in every module without imports. This avoids repetition while still scoping class names.

### Code splitting

Every page is `React.lazy()` wrapped and grouped under a single `<Suspense>` boundary. Vite produces separate chunks for Login, Dashboard, Users, and UserDetails, reducing the initial bundle.

---

## Tradeoffs

| Decision | Benefit | Cost |
|---|---|---|
| Client-side mock data | Zero external dependencies, offline-first | Not a real API integration |
| Client-side filter + paginate | Instant filter response, no loading flicker | All 500 records in memory |
| Zustand (no Redux) | 2 KB, minimal boilerplate | Less devtools ecosystem |
| SCSS Modules over Tailwind | Pixel-perfect custom design, no purge config | Larger style files |

---

## Performance Considerations

- **React.memo** on every pure component (rows, badges, cards) to avoid re-renders on parent state changes.
- **useMemo** for `filterUsers` and `paginateUsers` — recomputes only when dependencies change.
- **useCallback** for event handlers passed to memoised children.
- **Lazy routing** — only the current page's JS is evaluated.
- **Skeleton loaders** instead of spinners to reduce perceived latency.
- **staleTime: 5 min** in React Query to prevent redundant fetches.

---

## Accessibility

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`, `<section>`, `<dl>/<dt>/<dd>`.
- All interactive elements have visible focus rings (`:focus-visible` via `@mixin focus-ring`).
- Keyboard navigation: sidebar, pagination, table actions, filter dropdowns.
- `aria-label`, `aria-expanded`, `aria-current`, `aria-selected`, `aria-controls` used throughout.
- Screen-reader-only text via `.sr-only` for icon-only buttons.
- Color contrast meets WCAG AA on all text/background combinations.
- Status badges include a dot AND text (not color-only).
- Form fields: `<label>` association, `aria-required`, `aria-invalid`, `aria-describedby` on errors.

---

## Testing Strategy

Tests live in `src/tests/` and cover:

| File | Coverage |
|---|---|
| `Login.test.tsx` | Validation, show/hide password, successful submit, navigation |
| `Pagination.test.tsx` | Disabled states, page navigation, size change, aria-current |
| `utils.test.ts` | filterUsers, paginateUsers, formatDate, getUniqueOrganizations |
| `mockData.test.ts` | Generator correctness, caching, field completeness |
| `localStorage.test.ts` | Persist, rehydrate, clear, corrupt data handling |
| `StatusBadge.test.tsx` | All 4 status variants, aria-label, class application |

Run with `npm test -- --coverage` for the coverage report.

---

## Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

`vercel.json` configures SPA rewrites so React Router deep links work.

### Manual

```bash
npm run build
# Upload dist/ to any static host (Netlify, GitHub Pages, S3 + CloudFront)
```

For GitHub Pages, set `base: '/repo-name/'` in `vite.config.ts`.

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | MockAPI endpoint (optional) | `https://6270020422c706a0ae70b72c.mockapi.io/…` |

---

## License

MIT
