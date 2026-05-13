import { useNavigate } from 'react-router-dom';
import { ProductForm, Breadcrumb } from '@components';
import { useCreateProduct } from '@hooks';
import type { ProductSchemaType } from '@validation';

export const ProductCreate = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateProduct();

  const handleSubmit = async (data: ProductSchemaType) => {
    await mutateAsync(data);
    navigate('/admin');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb items={[{ label: 'Products', to: '/admin' }, { label: 'New Product' }]} />
      <h1 className="mb-8 text-xl font-bold text-gray-900 dark:text-gray-100">Create Product</h1>
      <ProductForm onSubmit={handleSubmit} isSubmitting={isPending} />
    </div>
  );
};
