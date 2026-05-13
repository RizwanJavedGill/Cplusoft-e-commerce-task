import { useState, useMemo, useEffect } from 'react';

export const usePagination = <T,>(items: T[], pageSize: number) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  // Reset to page 1 whenever the item list or page size changes
  // (e.g. after a filter is applied)
  useEffect(() => {
    setPage(1);
  }, [items.length, pageSize]);

  const currentPage = Math.min(page, totalPages);

  const paginatedItems = useMemo(
    () => items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [items, currentPage, pageSize]
  );

  const goToPage = (p: number) => setPage(Math.max(1, Math.min(p, totalPages)));

  return {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage: () => goToPage(currentPage + 1),
    prevPage: () => goToPage(currentPage - 1),
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
    startIndex: (currentPage - 1) * pageSize + 1,
    endIndex: Math.min(currentPage * pageSize, items.length),
    totalItems: items.length,
  };
};
