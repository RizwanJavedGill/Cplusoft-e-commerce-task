import { v4 as uuidv4 } from 'uuid';
import type { VariantType, VariantPermutation } from '@/types';

export const generateOptionsCombinations = (
  variantTypes: VariantType[]
): Record<string, string>[] => {
  const valid = variantTypes.filter((vt) => vt.name.trim() && vt.values.length > 0);
  if (!valid.length) return [];

  return valid.reduce<Record<string, string>[]>(
    (acc, vt) => {
      const next: Record<string, string>[] = [];
      for (const existing of acc) {
        for (const val of vt.values) {
          next.push({ ...existing, [vt.name]: val });
        }
      }
      return next;
    },
    [{}]
  );
};

export const regenerateVariants = (
  variantTypes: VariantType[],
  existing: VariantPermutation[]
): VariantPermutation[] => {
  const combos = generateOptionsCombinations(variantTypes);
  if (!combos.length) return [];

  return combos.map((options) => {
    const match = existing.find(
      (v) =>
        Object.keys(options).length === Object.keys(v.options).length &&
        Object.entries(options).every(([k, val]) => v.options[k] === val)
    );

    if (match) return { ...match, options };

    const skuSuffix = Object.values(options)
      .join('-')
      .toUpperCase()
      .replace(/\s+/g, '');

    return {
      id: uuidv4(),
      sku: `SKU-${skuSuffix}`,
      options,
      stock: 0,
      priceOverride: null,
      enabled: true,
    };
  });
};

export const formatOptions = (options: Record<string, string>): string => {
  return Object.entries(options)
    .map(([, v]) => v)
    .join(' / ');
};

export const getEffectivePrice = (
  basePrice: number,
  variant: VariantPermutation | null
): number => {
  if (!variant) return basePrice;
  return variant.priceOverride ?? basePrice;
};
