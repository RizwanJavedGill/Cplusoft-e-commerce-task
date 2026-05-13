import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProduct } from '@hooks';
import { useCartStore, toast } from '@store';
import { getEffectivePrice } from '@utils';
import type { VariantPermutation } from '@/types';

export const useProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const query = useProduct(id!);
  const { addItem } = useCartStore();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  const product = query.data;
  const hasVariants = (product?.variantTypes.length ?? 0) > 0;

  const allSelected = useMemo(
    () => !hasVariants || (product?.variantTypes.every((vt) => selectedOptions[vt.name]) ?? false),
    [hasVariants, product?.variantTypes, selectedOptions]
  );

  const matchedVariant = useMemo<VariantPermutation | null>(() => {
    if (!product || !hasVariants) return null;
    return product.variants.find(
      (v) =>
        v.enabled &&
        Object.entries(selectedOptions).every(([k, val]) => v.options[k] === val) &&
        Object.keys(selectedOptions).length === product.variantTypes.length
    ) ?? null;
  }, [product, hasVariants, selectedOptions]);

  const effectivePrice = useMemo(
    () => getEffectivePrice(product?.basePrice ?? 0, matchedVariant),
    [product?.basePrice, matchedVariant]
  );

  const stockAvailable = hasVariants ? (matchedVariant?.stock ?? 0) : Infinity;

  const isOutOfStock = hasVariants && allSelected && matchedVariant !== null && matchedVariant.stock === 0;

  const canAddToCart =
    allSelected &&
    (!hasVariants || (matchedVariant !== null && matchedVariant.stock > 0)) &&
    quantity >= 1 &&
    (stockAvailable === Infinity || quantity <= stockAvailable);

  const missingType = product?.variantTypes.find((vt) => !selectedOptions[vt.name]);

  const handleSelect = (typeName: string, value: string) =>
    setSelectedOptions((prev) => ({ ...prev, [typeName]: value }));

  const handleAddToCart = async () => {
    if (!canAddToCart || !product) return;
    setAddingToCart(true);
    try {
      await addItem(product.id, matchedVariant?.id ?? null, quantity);
      toast.success(`Added ${quantity} × "${product.title}" to cart!`);
    } catch {
      toast.error('Failed to add to cart — changes have been reverted. Please try again.');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleQuantityChange = (next: number) => setQuantity(next);

  return {
    query,
    product,
    hasVariants,
    allSelected,
    matchedVariant,
    effectivePrice,
    stockAvailable,
    isOutOfStock,
    canAddToCart,
    missingType,
    selectedOptions,
    quantity,
    addingToCart,
    handleSelect,
    handleAddToCart,
    handleQuantityChange,
  };
};
