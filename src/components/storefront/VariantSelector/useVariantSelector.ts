import type { VariantPermutation } from '@/types';

interface UseVariantSelectorProps {
  variants: VariantPermutation[];
  selected: Record<string, string>;
}

export const useVariantSelector = ({ variants, selected }: UseVariantSelectorProps) => {
  const isValueAvailable = (typeName: string, value: string): boolean => {
    const tentative = { ...selected, [typeName]: value };
    return variants.some(
      (v) => v.enabled && v.stock > 0 && Object.entries(tentative).every(([k, val]) => v.options[k] === val)
    );
  };
  return { isValueAvailable };
};
