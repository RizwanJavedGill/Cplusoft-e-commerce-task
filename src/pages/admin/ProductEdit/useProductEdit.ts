import { useNavigate, useParams } from 'react-router-dom';
import { useProduct, useUpdateProduct } from '@hooks';
import type { ProductSchemaType } from '@validation';

export const useProductEdit = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error, refetch } = useProduct(id!);
  const { mutateAsync, isPending } = useUpdateProduct();

  const handleSubmit = async (data: ProductSchemaType) => {
    await mutateAsync({ id: id!, data });
    navigate('/admin');
  };

  return { product, isLoading, error, refetch, isPending, handleSubmit };
};
