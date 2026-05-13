import { useState } from 'react';
import { useProducts, useDeleteProduct, usePagination } from '@hooks';
import { toast } from '@store';

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

export const useProductList = () => {
  const { data: products, isLoading, error, refetch } = useProducts();
  const deleteProduct = useDeleteProduct();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [pageInput, setPageInput] = useState('');
  const [pageInputError, setPageInputError] = useState('');

  const filtered = (products ?? []).filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const { paginatedItems, currentPage, totalPages, goToPage, startIndex, endIndex, totalItems } =
    usePagination(filtered, pageSize);

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setPageInput('');
    setPageInputError('');
  };

  const handleGoToPage = () => {
    const num = parseInt(pageInput, 10);
    if (isNaN(num) || num < 1) {
      setPageInputError('Enter a valid page number.');
      return;
    }
    if (num > totalPages) {
      setPageInputError(`Only ${totalPages} page${totalPages !== 1 ? 's' : ''} available.`);
      return;
    }
    setPageInputError('');
    goToPage(num);
    setPageInput('');
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await deleteProduct.mutateAsync(id);
      toast.success(`"${title}" deleted successfully`);
    } catch {
      toast.error(`Failed to delete "${title}". Please try again.`);
    } finally {
      setDeletingId(null);
    }
  };

  return {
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
  };
};
