import { ProductCard, SkeletonGrid, ErrorMessage, EmptyState } from '@components';
import { useHome } from './useHome';
import type { SortOption } from './useHome';

// ── Empty search icon ─────────────────────────────────────────────────────────

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

// ── Page ──────────────────────────────────────────────────────────────────────

export const Home = () => {
  const {
    isLoading,
    error,
    refetch,
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    visibleCount,
    filtered,
    hasMore,
    rows,
    gridRef,
    virtualizer,
    categories,
    clearFilters,
    INITIAL_BATCH,
  } = useHome();

  if (error)
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load products'}
          onRetry={() => refetch()}
        />
      </div>
    );

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-page">

      {/* ── Hero ── */}
      <section aria-label="Hero" className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 dark:border-violet-500/20 bg-violet-50/70 dark:bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" aria-hidden="true" />
          New arrivals every week
        </div>
        <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl text-gradient leading-tight pb-1">
          Discover Our Collection
        </h1>
        <p className="mt-3 text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Curated products across fashion, tech, lifestyle and more — all in one place.
        </p>
        {!isLoading && (
          <p className="mt-2 text-sm text-gray-400 dark:text-gray-500" aria-live="polite">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            {hasMore && ` — showing ${visibleCount}`}
          </p>
        )}
      </section>

      {/* ── Search ── */}
      <search aria-label="Search products" className="relative mb-6 max-w-2xl mx-auto block">
        <label htmlFor="storefront-search" className="sr-only">Search products</label>
        <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-violet-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          id="storefront-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, categories…"
          className="w-full rounded-2xl border border-white/60 dark:border-violet-500/15 py-3.5 pl-12 pr-4 text-sm glass text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-all"
        />
      </search>

      {/* ── Filters ── */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        {/* Category pills */}
        <nav aria-label="Filter by category">
          <ul role="list" className="flex flex-wrap gap-2">
            <li>
              <button
                onClick={() => setActiveCategory('')}
                aria-pressed={activeCategory === ''}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all active:scale-95 ${
                  activeCategory === ''
                    ? 'bg-gradient-brand text-white shadow-md shadow-violet-500/25'
                    : 'glass border border-white/50 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-violet-700 dark:hover:text-violet-300'
                }`}
              >
                All
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setActiveCategory(cat === activeCategory ? '' : cat)}
                  aria-pressed={activeCategory === cat}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all active:scale-95 ${
                    activeCategory === cat
                      ? 'bg-gradient-brand text-white shadow-md shadow-violet-500/25'
                      : 'glass border border-white/50 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-violet-700 dark:hover:text-violet-300'
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sort + availability selects */}
        <div className="ml-auto flex gap-2">
          <label htmlFor="sort-select" className="sr-only">Sort by</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-white/60 dark:border-violet-500/15 px-3 py-1.5 text-sm glass text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>

          <label htmlFor="stock-select" className="sr-only">Filter by availability</label>
          <select
            id="stock-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'in-stock')}
            className="rounded-xl border border-white/60 dark:border-violet-500/15 px-3 py-1.5 text-sm glass text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
          >
            <option value="all">All availability</option>
            <option value="in-stock">In stock only</option>
          </select>
        </div>
      </div>

      {/* ── Product grid / skeleton / empty ── */}
      {isLoading ? (
        <SkeletonGrid count={8} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<SearchIcon />}
          title="No products match your filters."
          description="Try adjusting your search or category."
          action={{ label: 'Clear all filters', onClick: clearFilters }}
        />
      ) : (
        /* Virtualized grid container */
        <div ref={gridRef}>
          <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const isLoader = virtualRow.index === rows.length;
              return (
                <div
                  key={virtualRow.key}
                  data-index={virtualRow.index}
                  ref={virtualizer.measureElement}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    transform: `translateY(${virtualRow.start - virtualizer.options.scrollMargin}px)`,
                  }}
                >
                  {isLoader ? (
                    <div className="flex justify-center py-10" aria-live="polite" aria-label="Loading more products">
                      <div className="flex items-center gap-3 text-sm text-gray-400 dark:text-gray-500">
                        <svg className="h-5 w-5 animate-spin text-violet-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Loading more…
                      </div>
                    </div>
                  ) : (
                    <ul
                      role="list"
                      className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-6"
                    >
                      {rows[virtualRow.index]?.map((product) => (
                        <li key={product.id}>
                          <ProductCard product={product} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* End-of-list indicator */}
          {!hasMore && filtered.length > INITIAL_BATCH && (
            <p className="py-10 text-center" aria-live="polite">
              <span className="inline-flex items-center gap-2 rounded-full glass border border-white/50 dark:border-violet-500/15 px-5 py-2 text-sm text-gray-400 dark:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                All {filtered.length} products shown
              </span>
            </p>
          )}
        </div>
      )}

    </main>
  );
};
