import { Link } from 'react-router-dom';
import { LoadingSpinner, ErrorMessage, Badge, Pagination, ProductImage, Button } from '@components';
import { useProductList } from './useProductList';

export const ProductList = () => {
  const {
    isLoading,
    error,
    refetch,
    search,
    setSearch,
    pageSize,
    pageInput,
    setPageInput,
    pageInputError,
    setPageInputError,
    filtered,
    paginatedItems,
    currentPage,
    totalPages,
    goToPage,
    startIndex,
    endIndex,
    totalItems,
    deletingId,
    PAGE_SIZE_OPTIONS,
    handlePageSizeChange,
    handleGoToPage,
    handleDelete,
  } = useProductList();

  if (isLoading) return <LoadingSpinner className="mt-20" size="lg" />;
  if (error)
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Failed to load products'}
        onRetry={() => refetch()}
      />
    );

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Products</h1>
          {totalItems > 0 && (
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
              Showing {startIndex}–{endIndex} of {totalItems}
            </p>
          )}
        </div>
        <Link to="/admin/products/new">
          <Button size="sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </Button>
        </Link>
      </div>

      {/* Search + Controls */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <label htmlFor="admin-search" className="sr-only">Search products</label>
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            id="admin-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or category…"
            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 py-2.5 pl-10 pr-4 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors"
          />
        </div>

        {/* Page size + Go-to-page */}
        <div className="flex flex-wrap items-start gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="page-size" className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
              Rows per page
            </label>
            <select
              id="page-size"
              value={pageSize}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="rounded-lg border border-gray-300 dark:border-gray-600 px-2.5 py-2 text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors"
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <label htmlFor="go-to-page" className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                Go to page
              </label>
              <input
                id="go-to-page"
                type="number"
                min={1}
                max={totalPages}
                value={pageInput}
                onChange={(e) => { setPageInput(e.target.value); setPageInputError(''); }}
                onKeyDown={(e) => e.key === 'Enter' && handleGoToPage()}
                placeholder={`1–${totalPages}`}
                className={`w-20 rounded-lg border px-2.5 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 transition-colors ${
                  pageInputError
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-gray-300 dark:border-gray-600 focus:border-violet-500 focus:ring-violet-500'
                }`}
              />
              <button
                onClick={handleGoToPage}
                className="rounded-lg bg-gradient-brand px-3 py-2 text-sm font-medium text-white hover:opacity-90 active:scale-95 transition-all"
              >
                Go
              </button>
            </div>
            {pageInputError && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {pageInputError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Table / Empty */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-600 p-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {search ? `No products matching "${search}"` : 'No products yet.'}
          </p>
          {!search && (
            <Link to="/admin/products/new" className="mt-3 inline-block text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline">
              Create your first product →
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700" aria-label="Products table">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  {['Product', 'Category', 'Price', 'Variants', 'Status', ''].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {paginatedItems.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <ProductImage
                          src={product.images[0]}
                          alt=""
                          placeholderSize="sm"
                          className="h-10 w-10 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{product.title}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 truncate max-w-xs">
                            {product.description.slice(0, 55)}…
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><Badge variant="blue">{product.category}</Badge></td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                      ${product.basePrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {product.variants.length > 0 ? (
                        <span>
                          {product.variants.length} combos
                          <span className="ml-1 text-xs text-gray-400 dark:text-gray-500">
                            ({product.variantTypes.map((vt) => vt.name).join(', ')})
                          </span>
                        </span>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={product.status === 'active' ? 'green' : 'gray'}>
                        {product.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          aria-label={`Edit ${product.title}`}
                          className="rounded-md p-1.5 text-gray-400 hover:bg-violet-50 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id, product.title)}
                          disabled={deletingId === product.id}
                          aria-label={`Delete ${product.title}`}
                          className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-colors disabled:opacity-50"
                        >
                          {deletingId === product.id ? (
                            <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            className="mt-6"
          />
        </>
      )}
    </div>
  );
};
