export const SkeletonCard = () => {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
    >
      <div className="aspect-square animate-skeleton bg-gray-200 dark:bg-gray-700" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="h-4 w-2/3 animate-skeleton rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-5 w-16 animate-skeleton rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
        <div className="h-3 w-full animate-skeleton rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-3 w-4/5 animate-skeleton rounded bg-gray-200 dark:bg-gray-700" />
        <div className="pt-2 h-5 w-1/3 animate-skeleton rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 8 }: { count?: number }) => {
  return (
    <div
      role="status"
      aria-label="Loading products…"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
};
