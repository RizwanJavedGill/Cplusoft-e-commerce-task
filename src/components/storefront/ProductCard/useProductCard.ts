import type { Product } from '@/types';

export const useProductCard = (product: Product) => {
  const enabledVariants = product.variants.filter((v) => v.enabled);
  const hasNoVariants = product.variants.length === 0;
  const inStock = enabledVariants.some((v) => v.stock > 0);
  const isAvailable = hasNoVariants || inStock;
  const prices = enabledVariants.map((v) => v.priceOverride ?? product.basePrice);
  const minPrice = prices.length > 0 ? Math.min(...prices) : product.basePrice;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : product.basePrice;
  const priceLabel = minPrice === maxPrice ? `$${minPrice.toFixed(2)}` : `From $${minPrice.toFixed(2)}`;
  const variantSummary = product.variantTypes.length > 0 ? product.variantTypes.map((vt) => vt.name).join(' · ') : null;
  return { isAvailable, minPrice, maxPrice, priceLabel, variantSummary };
};
