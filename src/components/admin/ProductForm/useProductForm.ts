import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { productSchema } from '@validation';
import { regenerateVariants } from '@utils';
import type { Product, VariantPermutation, VariantType } from '@/types';
import type { ProductSchemaType } from '@validation';

interface UseProductFormProps {
  initialData?: Product;
  onSubmit: (data: ProductSchemaType) => Promise<void>;
}

export const useProductForm = ({ initialData, onSubmit }: UseProductFormProps) => {
  const [variantTypes, setVariantTypes] = useState<VariantType[]>(initialData?.variantTypes ?? []);
  const [variants, setVariants] = useState<VariantPermutation[]>(initialData?.variants ?? []);
  const [imageInputs, setImageInputs] = useState<string[]>(
    initialData?.images.length ? initialData.images : ['']
  );

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ProductSchemaType>({
    resolver: yupResolver(productSchema),
    defaultValues: initialData
      ? { title: initialData.title, description: initialData.description, category: initialData.category, basePrice: initialData.basePrice, status: initialData.status, images: initialData.images, variantTypes: initialData.variantTypes, variants: initialData.variants }
      : { status: 'active', images: [], variantTypes: [], variants: [] },
  });

  const watchedBasePrice = watch('basePrice') ?? 0;

  useEffect(() => {
    setVariants((prev) => regenerateVariants(variantTypes, prev));
  }, [variantTypes]);

  const handleVariantTypesChange = (updated: VariantType[]) => setVariantTypes(updated);

  const handleFormSubmit = handleSubmit(async (formData) => {
    await onSubmit({ ...formData, images: imageInputs.filter(Boolean), variantTypes, variants });
  });

  const addImage = () => setImageInputs((prev) => [...prev, '']);
  const removeImage = (idx: number) => setImageInputs((prev) => prev.filter((_, i) => i !== idx));
  const updateImage = (idx: number, val: string) =>
    setImageInputs((prev) => prev.map((img, i) => (i === idx ? val : img)));

  return { register, errors, watchedBasePrice, variantTypes, variants, setVariants, imageInputs, handleVariantTypesChange, handleFormSubmit, addImage, removeImage, updateImage };
};
