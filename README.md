# ShopMini — Full-Stack Mini E-Commerce Platform

A production-quality single-page e-commerce application built with **React 18**, **TypeScript**, **Vite 5**, and **Tailwind CSS**. It includes a public storefront and a private admin panel, backed by a local **JSON Server** REST API.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Getting Started](#getting-started)
4. [Project Architecture](#project-architecture)
5. [Folder Structure](#folder-structure)
6. [Path Aliases](#path-aliases)
7. [Pages & Routing](#pages--routing)
8. [State Management](#state-management)
9. [API Layer & JSON Server](#api-layer--json-server)
10. [Component Design & Reusability](#component-design--reusability)
11. [Design System & Styling](#design-system--styling)
12. [Responsiveness](#responsiveness)
13. [Performance Techniques](#performance-techniques)
14. [Form Handling & Validation](#form-handling--validation)
15. [Testing](#testing)
16. [SEO & Accessibility](#seo--accessibility)
17. [Scalability & Maintainability](#scalability--maintainability)
18. [Scripts Reference](#scripts-reference)

---

## Features

### Storefront

- **Home page** — virtualized infinite-scroll product grid with real-time search, category filter pills, sort (price, name) and stock-availability filter
- **Product Detail** — image gallery, variant selector (size, color, etc.), dynamic price + stock indicator, add-to-cart with quantity control
- **Shopping Cart** — persisted cart with optimistic updates, quantity stepper, line-item remove, order summary, clear-all
- **Glassmorphism UI** — animated gradient background orbs, frosted-glass cards and panels, violet/blue gradient design system
- **Dark Mode** — full dark/light theme toggled in one click, persisted across sessions

### Admin Panel

- **Product List** — searchable, paginated table with per-row edit/delete, configurable rows-per-page, go-to-page input
- **Create Product** — full form with live validation: title, description, category, base price, status, image URLs
- **Edit Product** — same form pre-populated, breadcrumb navigation
- **Variant Manager** — define N variant types (e.g. Size, Color); combinations auto-generated as a Cartesian product
- **Permutation Table** — inline-edit SKU, stock and per-variant price override for every generated combination

---

## Tech Stack

| Layer          | Library / Tool                                | Version   |
| -------------- | --------------------------------------------- | --------- |
| UI framework   | React                                         | 18        |
| Language       | TypeScript                                    | 5.3       |
| Build tool     | Vite                                          | 5         |
| Styling        | Tailwind CSS                                  | 3.4       |
| Routing        | React Router DOM                              | 6         |
| Server state   | TanStack React Query                          | 5         |
| Client state   | Zustand + `persist` middleware                | 4.5       |
| Virtualisation | TanStack Virtual (`useWindowVirtualizer`)     | 3         |
| Forms          | React Hook Form + Yup + `@hookform/resolvers` | 7 / 1 / 3 |
| HTTP client    | Axios                                         | 1.6       |
| Mock API       | JSON Server                                   | 0.17      |
| ID generation  | uuid v4                                       | 9         |
| Class utility  | clsx                                          | 2.1       |
| Testing        | Vitest + Testing Library + jsdom              | 1.3 / 14  |
| Concurrency    | concurrently                                  | 8.2       |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
git clone <repository-url>
cd e-commerce
npm install
```

### Run (both servers simultaneously)

```bash
npm start
```

This single command runs two processes in parallel via `concurrently`:

| Process         | URL                   | Description                  |
| --------------- | --------------------- | ---------------------------- |
| Vite dev server | http://localhost:5173 | React SPA with HMR           |
| JSON Server     | http://localhost:3001 | REST API backed by `db.json` |

### Run individually

```bash
# React dev server only
npm run dev

# JSON Server only
npm run server
```

### Production build

```bash
npm run build      # TypeScript check → Vite bundle → dist/
npm run preview    # Serve the built dist/ locally
```

---

## Project Architecture

The project follows a **layered architecture** — each layer has a single responsibility and communicates only with the layers adjacent to it:

```
Browser
  └─ React SPA (Vite)
       ├─ Pages          — route-level containers (no business logic)
       ├─ Page hooks     — page-level business logic, co-located with their page
       ├─ Components     — pure presentational, re-used across pages
       ├─ Component hooks— component-level business logic, co-located
       ├─ Hooks          — shared React Query data hooks (server state)
       ├─ Store          — Zustand stores (client state: cart, toasts)
       ├─ API            — Axios functions (one file per resource)
       ├─ Validation     — Yup schemas
       ├─ Utils          — pure helper functions
       └─ Types          — shared TypeScript interfaces and enums

JSON Server (port 3001) ← Axios → API layer
```

### Separation of Concerns Pattern

Every component and page follows the **hook-component split**:

```
ComponentName/
├── ComponentName.tsx    ← pure JSX (presentation only)
├── useComponentName.ts  ← all state, effects, handlers
└── index.ts             ← barrel re-export
```

This means `.tsx` files contain almost no logic — they receive values and callbacks from the co-located hook. This makes components trivially testable and UI swappable without touching logic.

---

## Folder Structure

```
e-commerce/
├── db.json                     # JSON Server database (source of truth)
├── package.json
├── vite.config.ts              # Path aliases + Vite config
├── tsconfig.json               # Strict TS + path aliases
├── tailwind.config.js          # Custom animations, dark mode class strategy
├── vitest.config.ts            # Vitest + jsdom environment
│
└── src/
    ├── main.tsx                # React DOM root
    ├── App.tsx                 # Router, QueryClient, ThemeProvider, lazy pages
    ├── index.css               # Tailwind layers, glassmorphism, animations
    │
    ├── types/
    │   └── index.ts            # Product, CartItem, VariantType, VariantPermutation…
    │
    ├── api/
    │   ├── client/             # Axios instance + response interceptor
    │   ├── products/           # CRUD functions for /products
    │   ├── cart/               # CRUD functions for /cart
    │   └── index.ts            # Barrel export
    │
    ├── hooks/
    │   ├── useProducts/        # useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct
    │   ├── useProduct/         # useProduct (single, by id)
    │   ├── usePagination/      # Generic paginator hook
    │   └── index.ts
    │
    ├── store/
    │   ├── cartStore/          # Zustand cart store with optimistic updates + persist
    │   ├── toastStore/         # Zustand toast notification queue
    │   └── index.ts
    │
    ├── context/
    │   ├── ThemeContext/       # Dark/light theme provider + useTheme hook
    │   └── index.ts
    │
    ├── validation/
    │   ├── productSchema/      # Yup schema for product form (full + nested variants)
    │   └── index.ts
    │
    ├── utils/
    │   ├── variants/           # generateOptionsCombinations, regenerateVariants,
    │   │                       # formatOptions, getEffectivePrice
    │   └── index.ts
    │
    ├── components/
    │   ├── index.ts            # Master barrel — single import point for all components
    │   │
    │   ├── admin/
    │   │   ├── ProductForm/    # ProductForm + useProductForm
    │   │   ├── VariantManager/ # VariantManager + useVariantManager
    │   │   └── PermutationTable/ # PermutationTable + usePermutationTable
    │   │
    │   ├── shared/
    │   │   ├── AnimatedBackground/  # Floating CSS gradient orbs
    │   │   ├── Badge/               # Status / category pill (5 colour variants)
    │   │   ├── Breadcrumb/          # Accessible breadcrumb nav
    │   │   ├── Button/              # Polymorphic button (primary/secondary/danger/ghost, sm/md/lg)
    │   │   ├── EmptyState/          # Icon + title + description + CTA
    │   │   ├── ErrorMessage/        # Error display + retry
    │   │   ├── Footer/              # Glassmorphism footer + useFooter
    │   │   ├── FormField/           # Label + child input + error — form field wrapper
    │   │   ├── GlassPanel/          # Polymorphic frosted-glass card container
    │   │   ├── LoadingSpinner/      # Animated SVG spinner (sm/md/lg)
    │   │   ├── Navbar/              # Sticky header + useNavbar
    │   │   ├── Pagination/          # Page controls + usePageNumbers
    │   │   ├── ProductImage/        # img with SVG placeholder fallback
    │   │   ├── QuantityStepper/     # ± quantity input (sm/md sizes)
    │   │   ├── SkeletonCard/        # Loading skeleton card + SkeletonGrid
    │   │   └── Toaster/             # Toast notification system + useToaster
    │   │
    │   └── storefront/
    │       ├── ProductCard/    # Product grid card + useProductCard
    │       └── VariantSelector/ # Option group buttons + useVariantSelector
    │
    └── pages/
        ├── admin/
        │   ├── AdminLayout/    # Sidebar layout with <Outlet>
        │   ├── ProductCreate/  # Create form page
        │   ├── ProductEdit/    # Edit form page + useProductEdit
        │   └── ProductList/    # Paginated table page + useProductList
        │
        └── storefront/
            ├── Home/           # Virtualised grid page + useHome
            ├── ProductDetail/  # PDP page + useProductDetail
            └── CartPage/       # Cart page + useCartPage
```

---

## Path Aliases

All internal imports use short path aliases — no relative `../../` chains anywhere in the codebase.

| Alias         | Resolves to               |
| ------------- | ------------------------- |
| `@components` | `src/components/index.ts` |
| `@api`        | `src/api/index.ts`        |
| `@context`    | `src/context/index.ts`    |
| `@hooks`      | `src/hooks/index.ts`      |
| `@store`      | `src/store/index.ts`      |
| `@utils`      | `src/utils/index.ts`      |
| `@validation` | `src/validation/index.ts` |
| `@/types`     | `src/types/index.ts`      |

Defined in both `vite.config.ts` (runtime) and `tsconfig.json` `paths` (TypeScript intellisense).

**Example:**

```ts
// Instead of: import { Button } from '../../../components/shared/Button/Button'
import { Button, GlassPanel, Breadcrumb } from "@components";
```

---

## Pages & Routing

Routing is handled by **React Router v6** in `App.tsx`. All pages are **lazy-loaded** (`React.lazy` + `Suspense`) so each route is a separate JS chunk — the initial bundle stays small.

```
/                          → Home         (storefront grid)
/products/:id              → ProductDetail
/cart                      → CartPage
/admin                     → AdminLayout (nested layout)
  /admin           (index) → ProductList
  /admin/products/new      → ProductCreate
  /admin/products/:id/edit → ProductEdit
*                          → 404 inline fallback
```

### Nested Layouts

`AdminLayout` uses `<Outlet />` — the sidebar and main `<main>` wrapper are rendered once; child admin pages are injected into the outlet. This avoids remounting the sidebar on every admin navigation.

---

## State Management

The app uses **two distinct state layers** — the right tool for each job:

### Server State — TanStack React Query

All data that comes from the API (products list, single product) is owned by React Query.

```ts
// Declarative data fetching — caching, deduplication, background refetch
const { data: products, isLoading, error } = useProducts();

// Mutations auto-invalidate the cache on success
const { mutateAsync } = useCreateProduct();
```

| Hook                 | Purpose                                               |
| -------------------- | ----------------------------------------------------- |
| `useProducts()`      | Fetch all products                                    |
| `useProduct(id)`     | Fetch single product by id                            |
| `useCreateProduct()` | POST mutation, invalidates products cache             |
| `useUpdateProduct()` | PATCH mutation, invalidates products + single product |
| `useDeleteProduct()` | DELETE mutation, invalidates products cache           |

**Config:** `staleTime: 30_000` (30 s) — data is considered fresh for 30 seconds, preventing redundant refetches on tab focus.

### Client State — Zustand

Cart and toast state are **client-only** — they live in Zustand stores.

#### Cart Store (`useCartStore`)

```
items[]  ← persisted to localStorage under key "shopmini-cart"
```

Every mutation follows the **optimistic update + rollback** pattern:

```ts
// 1. Apply change immediately (UI feels instant)
set({ items: optimisticItems });
try {
  // 2. Persist to server
  await cartApi.update(id, { quantity });
} catch {
  // 3. Roll back on failure
  set({ items: previousItems });
  throw error;
}
```

| Action           | Behaviour                                                     |
| ---------------- | ------------------------------------------------------------- |
| `addItem`        | Merges quantity if item already exists; creates new otherwise |
| `removeItem`     | Optimistic delete + server DELETE                             |
| `updateQuantity` | Optimistic PATCH; calls `removeItem` if qty ≤ 0               |
| `clearCart`      | Optimistic clear + parallel DELETEs for all items             |
| `syncWithServer` | Called on cart mount to reconcile localStorage with server    |
| `totalItems()`   | Derived selector — sum of all quantities                      |

**Persistence:** Zustand `persist` middleware serialises `items[]` to `localStorage`. On refresh, the cart is immediately available from local state while the server sync runs in the background.

#### Toast Store (`toastStore`)

A lightweight queue: `toast.success(msg)` / `toast.error(msg)` push notifications that auto-dismiss after a timeout. The `<Toaster>` component subscribes to the store and renders the queue.

### Theme Context

`ThemeContext` provides `isDark` + `toggleTheme`. It applies/removes the `dark` class on `<html>`, which activates Tailwind's `darkMode: 'class'` strategy. Theme preference is persisted to `localStorage`.

---

## API Layer & JSON Server

### JSON Server

`db.json` is the entire database. JSON Server exposes it as a fully functional REST API on **port 3001**:

```
GET    /products          → list all products
GET    /products/:id      → single product
POST   /products          → create product
PATCH  /products/:id      → update product
DELETE /products/:id      → delete product

GET    /cart              → list cart items
POST   /cart              → add cart item
PATCH  /cart/:id          → update cart item (quantity)
DELETE /cart/:id          → remove cart item
```

Start the server standalone:

```bash
npm run server
# or
npx json-server --watch db.json --port 3001
```

### `db.json` Schema

```json
{
  "products": [
    {
      "id": "prod_1",
      "title": "Classic T-Shirt",
      "description": "...",
      "category": "Clothing",
      "basePrice": 25,
      "status": "active",
      "images": ["https://..."],
      "variantTypes": [
        { "id": "vt_1", "name": "Size", "values": ["S", "M", "L", "XL"] },
        { "id": "vt_2", "name": "Color", "values": ["Red", "Blue", "Black"] }
      ],
      "variants": [
        {
          "id": "var_1",
          "sku": "TSHIRT-S-RED",
          "options": { "Size": "S", "Color": "Red" },
          "stock": 10,
          "priceOverride": null,
          "enabled": true
        }
      ]
    }
  ],
  "cart": []
}
```

### Axios Client

`src/api/client/client.ts` creates a single Axios instance:

```ts
export const apiClient = axios.create({
  baseURL: "http://localhost:3001",
  headers: { "Content-Type": "application/json" },
});
```

A **response interceptor** normalises all error messages into a single `Error` instance — API modules never need to handle raw Axios errors.

### API Modules

Each resource is a plain object of async functions — no classes, no singletons:

```ts
// src/api/products/products.ts
export const productsApi = {
  getAll: () => apiClient.get<Product[]>("/products"),
  getById: (id) => apiClient.get<Product>(`/products/${id}`),
  create: (data) => apiClient.post<Product>("/products", data),
  update: (id, data) => apiClient.patch<Product>(`/products/${id}`, data),
  remove: (id) => apiClient.delete(`/products/${id}`),
};
```

---

## Component Design & Reusability

### Shared Components

Every shared component lives in `src/components/shared/` and can be imported from anywhere via `@components`:

| Component                       | Props                                              | Usage                                             |
| ------------------------------- | -------------------------------------------------- | ------------------------------------------------- |
| `Button`                        | `variant`, `size`, `loading`, `fullWidth`          | All CTA buttons throughout the app                |
| `Badge`                         | `variant` (green/red/blue/gray/yellow)             | Status labels, category tags                      |
| `GlassPanel`                    | `as` (polymorphic), `className`                    | Frosted-glass card/section/aside wrapper          |
| `FormField`                     | `htmlFor`, `label`, `required`, `error`, `colSpan` | Every form input with its label and error         |
| `EmptyState`                    | `icon`, `title`, `description`, `action`           | Empty cart, no search results, no products        |
| `Breadcrumb`                    | `items[]` (`label` + optional `to`)                | Admin and PDP breadcrumb navigation               |
| `ProductImage`                  | `src`, `alt`, `placeholderSize`                    | Product images with SVG fallback on error/missing |
| `QuantityStepper`               | `value`, `min`, `max`, `onChange`, `size`          | Cart row and PDP quantity control                 |
| `LoadingSpinner`                | `size`, `className`                                | Full-page loading state                           |
| `ErrorMessage`                  | `message`, `onRetry`                               | API error display with retry button               |
| `Pagination`                    | `currentPage`, `totalPages`, `onPageChange`        | Admin product table pagination                    |
| `SkeletonCard` / `SkeletonGrid` | `count`                                            | Loading skeleton for product grid                 |

### Polymorphic `GlassPanel`

`GlassPanel` accepts an `as` prop to render as any HTML element while keeping the glass styling:

```tsx
<GlassPanel as="section" aria-label="Product details">…</GlassPanel>
<GlassPanel as="aside" aria-label="Order summary">…</GlassPanel>
<GlassPanel as="figure" className="aspect-square !p-0">…</GlassPanel>
```

### `React.memo`

`Button`, `GlassPanel`, `EmptyState`, `FormField` and other purely presentational components are wrapped with `React.memo` — they only re-render when their props change.

### Component Hook Pattern

Business logic is always extracted into a co-located `useXxx` hook. The `.tsx` file is a thin template:

```tsx
// ProductCard.tsx — only JSX
export const ProductCard = ({ product }: Props) => {
  const { isAvailable, minPrice, priceLabel } = useProductCard(product);
  return <article>…</article>;
};

// useProductCard.ts — only logic
export const useProductCard = (product: Product) => {
  const minPrice = useMemo(…);
  const isAvailable = useMemo(…);
  return { isAvailable, minPrice, priceLabel };
};
```

### Variant Generation Logic (`src/utils/variants/`)

The variant system uses a **Cartesian product** algorithm:

```
Size: [S, M]  ×  Color: [Red, Blue]  →  S-Red, S-Blue, M-Red, M-Blue
```

`regenerateVariants` is smart — it diffs the new combinations against existing ones and **preserves SKU, stock and price overrides** for unchanged combinations, only generating fresh entries for new ones.

---

## Design System & Styling

### Glassmorphism

Two CSS utilities drive the frosted-glass aesthetic:

```css
.glass {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px) saturate(180%);
}
.glass-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px) saturate(150%);
}
```

Dark mode overrides switch to near-opaque dark backgrounds with a violet border tint.

### Brand Gradient CSS Classes

Instead of repeating `style={{ background: 'linear-gradient(…)' }}` everywhere, two CSS utilities are defined:

```css
.bg-gradient-brand {
  background: linear-gradient(135deg, #7c3aed 0%, #2563eb 100%);
}
.bg-gradient-brand-full {
  background: linear-gradient(135deg, #7c3aed 0%, #2563eb 60%, #06b6d4 100%);
}
```

Used by: `Button` (primary), active category pills, sidebar nav active links, cart badge, all CTA buttons.

### Text Gradient

```css
.text-gradient {
  background: linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

Used for: `<h1>` headings, prices, logo text.

### Animated Background Orbs

`AnimatedBackground` renders five `<div>` orbs with `position: absolute`, `border-radius: 50%`, CSS `filter: blur()`, and unique `@keyframes` animations (`orbFloat1`–`orbFloat5`). Each orb moves on an independent path and timescale, creating a living depth effect. All animation is GPU-accelerated (`transform`, `will-change: transform`).

### Tailwind Custom Animations

Defined in `tailwind.config.js`:

| Token                  | Usage                                       |
| ---------------------- | ------------------------------------------- |
| `animate-page`         | Fade-slide-up entrance on every page render |
| `animate-bounce-badge` | Cart badge count bump animation             |
| `animate-skeleton`     | Pulsing skeleton card shimmer               |
| `animate-shimmer`      | Shimmer sweep on loading states             |

### Dark Mode

`darkMode: 'class'` in `tailwind.config.js` — dark styles activate when `<html>` has the `dark` class. `ThemeContext` toggles it and saves the preference to `localStorage`.

---

## Responsiveness

The UI is **mobile-first** throughout. All layout changes happen via Tailwind responsive prefixes (`sm:`, `md:`, `lg:`).

### Key Breakpoints

| Breakpoint         | Layout change                                                  |
| ------------------ | -------------------------------------------------------------- |
| `< 640px` (mobile) | Single-column grid, stacked form fields, hidden admin sidebar  |
| `sm: 640px`        | Two-column product grid, side-by-side form rows                |
| `md: 768px`        | Three-column product grid                                      |
| `lg: 1024px`       | Four-column grid, admin sidebar visible, two-column PDP layout |

### Dynamic Column Detection (Virtualised Grid)

The `Home` page uses `ResizeObserver` on the grid container ref to detect the actual rendered column count at runtime:

```ts
const obs = new ResizeObserver(([entry]) => {
  const w = entry.contentRect.width;
  if (w < 640) setCols(1);
  else if (w < 768) setCols(2);
  else if (w < 1024) setCols(3);
  else setCols(4);
});
```

This drives the virtualizer's row grouping so it always matches the actual CSS grid — no layout desync between virtual rows and visible columns.

### Responsive Admin Table

The admin `ProductList` table scrolls horizontally on small screens via `overflow-hidden` + `min-w-full` on the inner `<table>`. The header controls stack vertically below `sm:` via `flex-col` → `sm:flex-row`.

---

## Performance Techniques

### 1. Code Splitting (Lazy Pages)

Every page is a separate dynamically imported chunk:

```ts
const Home = lazy(() =>
  import("./pages/storefront/Home/index").then((m) => ({ default: m.Home })),
);
```

The initial JS bundle only contains `App`, `Navbar`, `Footer`, and React itself. Each page chunk downloads on first navigation to that route.

### 2. Window Virtualisation (`useWindowVirtualizer`)

The Home page product grid renders **only the rows currently in the viewport** regardless of how many products exist in the database. The `useWindowVirtualizer` from `@tanstack/react-virtual` calculates item positions against the window scroll position:

```ts
const virtualizer = useWindowVirtualizer({
  count: rowCount, // total number of rows (grouped by column count)
  estimateSize: () => 380, // estimated px height per row
  overscan: 2, // render 2 extra rows above/below viewport
  scrollMargin: gridRef.current?.offsetTop ?? 0,
});
```

DOM nodes for off-screen rows are unmounted entirely. This keeps the DOM size constant at O(viewport) regardless of catalogue size.

### 3. Infinite Scroll + Batch Loading

Products are loaded in **batches of 8** (`INITIAL_BATCH`, `LOAD_MORE_BATCH`). When the virtualizer's last visible item is the sentinel row, the next batch is added to `visibleCount`. This pairs with virtualisation: the user never waits for all products to render up front.

### 4. React Query Caching

- Products list is cached for **30 seconds** (`staleTime: 30_000`)
- Navigating back to the home page uses the cached list instantly — no spinner
- Mutations trigger targeted `invalidateQueries` so only the affected data refetches

### 5. Optimistic UI Updates

Cart operations apply changes to the Zustand store before the network request:

- The UI responds in **0ms** (no loading state for normal operations)
- On server error the previous state is restored and a toast is shown
- Users never wait for a server round-trip to see their cart update

### 6. `useMemo` and `useCallback`

Expensive computations are memoised to avoid recalculation on every render:

```ts
// Only recomputes when products, search, category, sort change
const filtered = useMemo(() => { … }, [products, search, activeCategory, statusFilter, sortBy]);

// Only recomputes when filtered items or column count change
const rows = useMemo(() => { … }, [visibleItems, cols]);

// Stable reference across renders
const loadMore = useCallback(() => { … }, [filtered.length]);
```

### 7. `React.memo` on Presentational Components

Pure display components (`Button`, `GlassPanel`, `EmptyState`, `FormField`) are wrapped with `React.memo` — they bail out of re-rendering when their parent re-renders but their own props haven't changed.

### 8. `loading="lazy"` on Images

Every product image in the grid sets `loading="lazy"` — the browser defers loading off-screen images until they approach the viewport.

### 9. GPU-Accelerated Animations

All CSS animations use `transform` and `opacity` only (no layout-triggering properties). Background orbs have `will-change: transform` so the browser promotes them to their own compositor layer.

---

## Form Handling & Validation

Forms use **React Hook Form** for registration and submission, **Yup** for the schema, and **`@hookform/resolvers`** to connect them:

```ts
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<ProductSchemaType>({
  resolver: yupResolver(productSchema),
  defaultValues: initialData ?? {
    status: "active",
    images: [""],
    variantTypes: [],
    variants: [],
  },
});
```

### Yup Schema Highlights

- `title`: required, min 3 chars, max 100 chars
- `description`: required, min 10 chars
- `category`: required, must be a known CATEGORIES value
- `basePrice`: required number > 0.01
- `images[]`: array of valid URLs
- `variantTypes[]`: nested — each type needs a `name` and at least one `value`
- `variants[]`: nested — each permutation needs a unique `sku`, non-negative `stock`, optional `priceOverride`

### `FormField` Component

A shared `FormField` wrapper eliminates the label + input + error paragraph repetition:

```tsx
<FormField
  htmlFor="field-title"
  label="Title"
  required
  error={errors.title?.message}
  colSpan="full"
>
  <input id="field-title" {...register("title")} className={inputCls} />
</FormField>
```

The `htmlFor` ↔ `id` connection makes every field label-clickable and fully accessible.

---

## Testing

Testing uses **Vitest** (Vite-native test runner) + **Testing Library** + **jsdom**:

```bash
npm test          # watch mode
npm run test:run  # single run (CI)
npm run test:ui   # Vitest browser UI
npm run coverage  # coverage report (v8 provider)
```

Test files sit alongside the code they test:

```
src/
├── components/storefront/ProductCard/ProductCard.test.tsx
├── store/cartStore.test.ts
└── utils/variants.test.ts
```

### `setupTests.ts`

```ts
import "@testing-library/jest-dom"; // adds toBeInTheDocument(), toHaveClass(), etc.
```

### Example — Cart Store Test

```ts
it("adds a new item optimistically", async () => {
  const store = useCartStore.getState();
  await store.addItem("prod_1", null, 1);
  expect(store.items).toHaveLength(1);
  expect(store.totalItems()).toBe(1);
});
```

---

## SEO & Accessibility

### Semantic HTML

Every page uses the correct HTML landmarks:

| Element                    | Used for                                                 |
| -------------------------- | -------------------------------------------------------- |
| `<header>`                 | Navbar                                                   |
| `<nav>`                    | Main nav, breadcrumb, sidebar nav, category filter pills |
| `<main id="main-content">` | Page content (skip link target)                          |
| `<article>`                | Each product card                                        |
| `<section aria-label="…">` | Named page sections (hero, product details)              |
| `<aside>`                  | Admin sidebar, cart order summary                        |
| `<footer>`                 | Site footer                                              |
| `<figure>`                 | Product image panels                                     |
| `<search>`                 | Search input wrapper (HTML5 landmark)                    |
| `<ul role="list"><li>`     | Nav items, product grids, image inputs                   |
| `<table><thead><tbody>`    | Admin product table                                      |
| `<dl><dt><dd>`             | Cart order summary key-value pairs                       |
| `<s>`                      | Struck-through original price                            |
| `<strong>`                 | Current/effective price                                  |
| `<h1>–<h3>`                | Proper heading hierarchy on every page                   |

### Accessibility Features

- **Skip link** — "Skip to main content" visible on keyboard focus, targets `#main-content`
- **`aria-label`** — on all icon-only buttons (cart, dark-mode toggle, remove item)
- **`aria-live="polite"`** — on cart item count, product count, stock status, load-more
- **`aria-pressed`** — on toggle buttons (category pills, availability filter)
- **`aria-busy`** — on Button when `loading={true}`
- **`role="alert"`** on form error messages for screen reader announcement
- **`role="radiogroup"`** on the status radio group
- **`role="list"`** on all `<ul>` lists styled with `list-style: none`
- **`htmlFor`/`id` pairs** — every form label is programmatically associated with its input
- **Focus ring** — `:focus-visible` global rule + `focus-visible:ring-2 focus-visible:ring-violet-500` on interactive elements

---

## Scalability & Maintainability

### Why This Architecture Scales

| Concern                                | Solution                                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| Adding a new page                      | Create `pages/storefront/NewPage/` folder, add `lazy()` import in `App.tsx`                |
| Adding a new API resource              | Add `src/api/newResource/` + corresponding hook in `src/hooks/useNewResource/`             |
| Adding a new shared component          | Create `src/components/shared/NewComponent/`, export from `src/components/index.ts`        |
| Changing the API base URL              | One change in `src/api/client/client.ts`                                                   |
| Changing the design system             | One change in `index.css` (CSS custom properties / utility classes)                        |
| Swapping the mock API for real backend | Replace JSON Server URL in `client.ts`; no other files change                              |
| TypeScript safety                      | `strict: true`, `noUnusedLocals`, `noUnusedParameters` — the compiler enforces correctness |

### Barrel Exports

Every folder exposes a single `index.ts`. Consumers import from the alias, not from deep paths:

```ts
// ✅ Clean — consumer doesn't know the internal folder structure
import { Button, GlassPanel, FormField } from "@components";

// ❌ Brittle — breaks if you rename an internal file
import { Button } from "../../components/shared/Button/Button";
```

### Replacing JSON Server with a Real Backend

The entire API contract is isolated in `src/api/`. To switch to a real backend:

1. Change `baseURL` in `src/api/client/client.ts`
2. Adjust endpoint paths in `src/api/products/` and `src/api/cart/` if needed
3. Add auth headers to the Axios interceptor

No component, hook, store, or page file needs to change.

---

## Scripts Reference

| Script             | Command            | Description                                         |
| ------------------ | ------------------ | --------------------------------------------------- |
| Start both servers | `npm start`        | Vite (5173) + JSON Server (3001) via `concurrently` |
| Dev server only    | `npm run dev`      | Vite HMR on port 5173                               |
| JSON Server only   | `npm run server`   | `json-server --watch db.json --port 3001`           |
| Production build   | `npm run build`    | `tsc` type check + Vite bundle → `dist/`            |
| Preview build      | `npm run preview`  | Serve `dist/` locally                               |
| Tests (watch)      | `npm test`         | Vitest in watch mode                                |
| Tests (single run) | `npm run test:run` | Vitest — exits after all tests pass/fail            |
| Test UI            | `npm run test:ui`  | Vitest browser dashboard                            |
| Coverage           | `npm run coverage` | v8 coverage report                                  |

---

## Environment

The app expects JSON Server running on `http://localhost:3001`. If you change the port, update `src/api/client/client.ts`:

```ts
export const apiClient = axios.create({
  baseURL: "http://localhost:3001", // ← change here only
});
```

No `.env` file is required for local development.

---

_Built with React 18 · TypeScript 5 · Vite 5 · Tailwind CSS 3 · TanStack Query 5 · Zustand 4_
