import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider } from '@context';
import { Navbar, LoadingSpinner, Toaster, AnimatedBackground, Footer } from '@components';

// ── Code-split pages (lazy loading) ─────────────────────────────────────────
const Home = lazy(() =>
  import('./pages/storefront/Home/index').then((m) => ({ default: m.Home }))
);
const ProductDetail = lazy(() =>
  import('./pages/storefront/ProductDetail/index').then((m) => ({ default: m.ProductDetail }))
);
const CartPage = lazy(() =>
  import('./pages/storefront/CartPage/index').then((m) => ({ default: m.CartPage }))
);
const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout/index').then((m) => ({ default: m.AdminLayout }))
);
const ProductList = lazy(() =>
  import('./pages/admin/ProductList/index').then((m) => ({ default: m.ProductList }))
);
const ProductCreate = lazy(() =>
  import('./pages/admin/ProductCreate/index').then((m) => ({ default: m.ProductCreate }))
);
const ProductEdit = lazy(() =>
  import('./pages/admin/ProductEdit/index').then((m) => ({ default: m.ProductEdit }))
);

// ── React Query ──────────────────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function PageLoader() {
  return <LoadingSpinner className="mt-20" size="lg" />;
}

export default function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col transition-colors">
            <AnimatedBackground />
            <Navbar />
            <div className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Storefront */}
                  <Route path="/" element={<Home />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<CartPage />} />

                  {/* Admin */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<ProductList />} />
                    <Route path="products/new" element={<ProductCreate />} />
                    <Route path="products/:id/edit" element={<ProductEdit />} />
                  </Route>

                  {/* 404 */}
                  <Route
                    path="*"
                    element={
                      <div className="flex flex-col items-center justify-center py-32 text-center animate-page">
                        <h1 className="text-6xl font-bold text-gray-200 dark:text-gray-700">404</h1>
                        <p className="mt-4 text-gray-500 dark:text-gray-400">Page not found</p>
                        <a href="/" className="mt-4 text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline">
                          Go home →
                        </a>
                      </div>
                    }
                  />
                </Routes>
              </Suspense>
            </div>
            <Footer />
          </div>

          {/* Global toast notifications */}
          <Toaster />
        </BrowserRouter>

        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
