import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { useProducts } from '@hooks';
import type { Product } from '@/types';

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

const INITIAL_BATCH = 8;
const LOAD_MORE_BATCH = 8;
const ROW_ESTIMATE = 380;

const getMinPrice = (p: Product) => {
  const enabled = p.variants.filter((v) => v.enabled);
  return enabled.length ? Math.min(...enabled.map((v) => v.priceOverride ?? p.basePrice)) : p.basePrice;
};

export const useHome = () => {
  const { data: products, isLoading, error, refetch } = useProducts();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'in-stock'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [cols, setCols] = useState(4);

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w < 640) setCols(1);
      else if (w < 768) setCols(2);
      else if (w < 1024) setCols(3);
      else setCols(4);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const categories = useMemo(
    () => [...new Set((products ?? []).filter((p) => p.status === 'active').map((p) => p.category))],
    [products]
  );

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = products.filter((p) => {
      if (p.status !== 'active') return false;
      if (activeCategory && p.category !== activeCategory) return false;
      if (statusFilter === 'in-stock') {
        const inStock = p.variants.length === 0 || p.variants.some((v) => v.enabled && v.stock > 0);
        if (!inStock) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
    switch (sortBy) {
      case 'price-asc':  result = [...result].sort((a, b) => getMinPrice(a) - getMinPrice(b)); break;
      case 'price-desc': result = [...result].sort((a, b) => getMinPrice(b) - getMinPrice(a)); break;
      case 'name-asc':   result = [...result].sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'name-desc':  result = [...result].sort((a, b) => b.title.localeCompare(a.title)); break;
    }
    return result;
  }, [products, search, activeCategory, statusFilter, sortBy]);

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [filtered.length, search, activeCategory, statusFilter, sortBy]);

  const hasMore = visibleCount < filtered.length;

  const visibleItems = filtered.slice(0, visibleCount);
  const rows = useMemo(() => {
    const r: (typeof visibleItems)[] = [];
    for (let i = 0; i < visibleItems.length; i += cols) {
      r.push(visibleItems.slice(i, i + cols));
    }
    return r;
  }, [visibleItems, cols]);

  const rowCount = rows.length + (hasMore ? 1 : 0);

  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => ROW_ESTIMATE,
    overscan: 2,
    scrollMargin: gridRef.current?.offsetTop ?? 0,
  });

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_BATCH, filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    const virtualItems = virtualizer.getVirtualItems();
    if (!virtualItems.length) return;
    const last = virtualItems[virtualItems.length - 1];
    if (last.index >= rows.length && hasMore) {
      loadMore();
    }
  }, [virtualizer.getVirtualItems(), rows.length, hasMore, loadMore]);

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('');
    setStatusFilter('all');
    setSortBy('default');
  };

  return {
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
  };
};
