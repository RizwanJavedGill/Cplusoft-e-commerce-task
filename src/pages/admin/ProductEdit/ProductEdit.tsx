import { ProductForm, LoadingSpinner, ErrorMessage, Breadcrumb } from '@components';
import { useProductEdit } from './useProductEdit';

export const ProductEdit = () => {
  const { product, isLoading, error, refetch, isPending, handleSubmit } = useProductEdit();

  if (isLoading) return <LoadingSpinner className="mt-20" size="lg" />;
  if (error || !product)
    return (
      <ErrorMessage
        message={error instanceof Error ? error.message : 'Product not found'}
        onRetry={() => refetch()}
      />
    );

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb
        items={[{ label: 'Products', to: '/admin' }, { label: product.title }]}
      />
      <h1 className="mb-8 text-xl font-bold text-gray-900 dark:text-gray-100">Edit Product</h1>
      <ProductForm initialData={product} onSubmit={handleSubmit} isSubmitting={isPending} />
    </div>
  );
};
