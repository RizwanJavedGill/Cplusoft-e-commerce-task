import { describe, it, expect } from 'vitest';
import {
  generateOptionsCombinations,
  regenerateVariants,
  formatOptions,
  getEffectivePrice,
} from '@utils';
import type { VariantPermutation, VariantType } from '@/types';

// ─── generateOptionsCombinations ───────────────────────────────────────────

describe('generateOptionsCombinations', () => {
  it('returns empty array when given no variant types', () => {
    expect(generateOptionsCombinations([])).toEqual([]);
  });

  it('returns empty array when all types have no values', () => {
    const types: VariantType[] = [{ id: '1', name: 'Size', values: [] }];
    expect(generateOptionsCombinations(types)).toEqual([]);
  });

  it('ignores variant types with an empty name', () => {
    const types: VariantType[] = [{ id: '1', name: '', values: ['S', 'M'] }];
    expect(generateOptionsCombinations(types)).toEqual([]);
  });

  it('generates single-type combinations correctly', () => {
    const types: VariantType[] = [{ id: '1', name: 'Size', values: ['S', 'M', 'L'] }];
    expect(generateOptionsCombinations(types)).toEqual([
      { Size: 'S' },
      { Size: 'M' },
      { Size: 'L' },
    ]);
  });

  it('generates correct cartesian product for Size × Color — matches project scope example', () => {
    const types: VariantType[] = [
      { id: '1', name: 'Size', values: ['S', 'M'] },
      { id: '2', name: 'Color', values: ['Red', 'Blue'] },
    ];
    const result = generateOptionsCombinations(types);

    expect(result).toHaveLength(4);
    expect(result).toContainEqual({ Size: 'S', Color: 'Red' });
    expect(result).toContainEqual({ Size: 'S', Color: 'Blue' });
    expect(result).toContainEqual({ Size: 'M', Color: 'Red' });
    expect(result).toContainEqual({ Size: 'M', Color: 'Blue' });
  });

  it('generates 3-dimensional combinations (Size × Color × Material)', () => {
    const types: VariantType[] = [
      { id: '1', name: 'Size', values: ['S', 'L'] },
      { id: '2', name: 'Color', values: ['Red', 'Blue'] },
      { id: '3', name: 'Material', values: ['Cotton'] },
    ];
    const result = generateOptionsCombinations(types);
    expect(result).toHaveLength(4); // 2 × 2 × 1
    expect(result[0]).toHaveProperty('Size');
    expect(result[0]).toHaveProperty('Color');
    expect(result[0]).toHaveProperty('Material');
  });

  it('skips types with empty values but keeps valid ones', () => {
    const types: VariantType[] = [
      { id: '1', name: 'Size', values: ['S', 'M'] },
      { id: '2', name: 'Color', values: [] }, // skipped
    ];
    const result = generateOptionsCombinations(types);
    expect(result).toEqual([{ Size: 'S' }, { Size: 'M' }]);
  });
});

// ─── regenerateVariants ────────────────────────────────────────────────────

describe('regenerateVariants', () => {
  const sizeColor: VariantType[] = [
    { id: '1', name: 'Size', values: ['S', 'M'] },
    { id: '2', name: 'Color', values: ['Red', 'Blue'] },
  ];

  it('returns empty array when variant types are empty', () => {
    expect(regenerateVariants([], [])).toEqual([]);
  });

  it('creates fresh variants with sensible defaults for new combinations', () => {
    const result = regenerateVariants(sizeColor, []);
    expect(result).toHaveLength(4);
    result.forEach((v) => {
      expect(v.stock).toBe(0);
      expect(v.priceOverride).toBeNull();
      expect(v.enabled).toBe(true);
      expect(v.id).toBeTruthy();
      expect(v.sku).toMatch(/^SKU-/);
    });
  });

  it('preserves SKU, stock, and priceOverride for matching existing combinations', () => {
    const existing: VariantPermutation[] = [
      {
        id: 'keep-me',
        sku: 'CUSTOM-SKU-001',
        options: { Size: 'S', Color: 'Red' },
        stock: 42,
        priceOverride: 99.99,
        enabled: false,
      },
    ];

    const result = regenerateVariants(sizeColor, existing);
    const preserved = result.find(
      (v) => v.options.Size === 'S' && v.options.Color === 'Red'
    );

    expect(preserved).toBeDefined();
    expect(preserved!.id).toBe('keep-me');
    expect(preserved!.sku).toBe('CUSTOM-SKU-001');
    expect(preserved!.stock).toBe(42);
    expect(preserved!.priceOverride).toBe(99.99);
    expect(preserved!.enabled).toBe(false);
  });

  it('assigns new IDs and default values to brand-new combinations', () => {
    const existing: VariantPermutation[] = [
      {
        id: 'old',
        sku: 'OLD-SKU',
        options: { Size: 'S', Color: 'Red' },
        stock: 10,
        priceOverride: null,
        enabled: true,
      },
    ];

    const result = regenerateVariants(sizeColor, existing);
    const newVariant = result.find(
      (v) => v.options.Size === 'S' && v.options.Color === 'Blue'
    );

    expect(newVariant).toBeDefined();
    expect(newVariant!.id).not.toBe('old');
    expect(newVariant!.stock).toBe(0);
  });

  it('removes combinations when a value is deleted from a type', () => {
    const existing: VariantPermutation[] = [
      { id: '1', sku: 'S-R', options: { Size: 'S', Color: 'Red' }, stock: 5, priceOverride: null, enabled: true },
      { id: '2', sku: 'M-R', options: { Size: 'M', Color: 'Red' }, stock: 3, priceOverride: null, enabled: true },
    ];

    const reducedTypes: VariantType[] = [
      { id: '1', name: 'Size', values: ['S'] }, // M removed
      { id: '2', name: 'Color', values: ['Red'] },
    ];

    const result = regenerateVariants(reducedTypes, existing);
    expect(result).toHaveLength(1);
    expect(result[0].options).toEqual({ Size: 'S', Color: 'Red' });
    expect(result[0].id).toBe('1'); // preserved
  });
});

// ─── formatOptions ─────────────────────────────────────────────────────────

describe('formatOptions', () => {
  it('joins option values with " / "', () => {
    expect(formatOptions({ Size: 'M', Color: 'Blue' })).toBe('M / Blue');
  });

  it('returns single value for single option', () => {
    expect(formatOptions({ Color: 'Red' })).toBe('Red');
  });
});

// ─── getEffectivePrice ─────────────────────────────────────────────────────

describe('getEffectivePrice', () => {
  const base = 25;
  const variant: VariantPermutation = {
    id: 'v1',
    sku: 'SKU',
    options: { Size: 'M' },
    stock: 5,
    priceOverride: 30,
    enabled: true,
  };

  it('returns basePrice when variant is null', () => {
    expect(getEffectivePrice(base, null)).toBe(25);
  });

  it('returns priceOverride when set on the variant', () => {
    expect(getEffectivePrice(base, variant)).toBe(30);
  });

  it('falls back to basePrice when priceOverride is null', () => {
    expect(getEffectivePrice(base, { ...variant, priceOverride: null })).toBe(25);
  });
});
