import type { VariantPermutation } from '@/types';

interface UsePermutationTableProps {
  variants: VariantPermutation[];
  onChange: (variants: VariantPermutation[]) => void;
}

export const usePermutationTable = ({ variants, onChange }: UsePermutationTableProps) => {
  const updateRow = (id: string, patch: Partial<VariantPermutation>) =>
    onChange(variants.map((v) => (v.id === id ? { ...v, ...patch } : v)));

  const updateSku = (id: string, sku: string) => updateRow(id, { sku });
  const updateStock = (id: string, raw: string) => updateRow(id, { stock: parseInt(raw) || 0 });
  const updatePriceOverride = (id: string, raw: string) =>
    updateRow(id, { priceOverride: raw === '' ? null : parseFloat(raw) });
  const clearPriceOverride = (id: string) => updateRow(id, { priceOverride: null });
  const toggleEnabled = (id: string, current: boolean) => updateRow(id, { enabled: !current });

  return { updateSku, updateStock, updatePriceOverride, clearPriceOverride, toggleEnabled };
};
