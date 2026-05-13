import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ProductCard } from './ProductCard';
import type { Product } from '../../../types';

// ── Fixtures ──────────────────────────────────────────────────────────────

const baseProduct: Product = {
  id: 'prod-test',
  title: 'Test T-Shirt',
  description: 'A great test product description here',
  category: 'Clothing',
  basePrice: 25,
  status: 'active',
  images: ['https://example.com/img.jpg'],
  variantTypes: [
    { id: 'vt1', name: 'Size', values: ['S', 'M'] },
    { id: 'vt2', name: 'Color', values: ['Red', 'Blue'] },
  ],
  variants: [
    { id: 'v1', sku: 'TEST-S-RED', options: { Size: 'S', Color: 'Red' }, stock: 5, priceOverride: null, enabled: true },
    { id: 'v2', sku: 'TEST-S-BLU', options: { Size: 'S', Color: 'Blue' }, stock: 0, priceOverride: null, enabled: true },
    { id: 'v3', sku: 'TEST-M-RED', options: { Size: 'M', Color: 'Red' }, stock: 3, priceOverride: 28, enabled: true },
    { id: 'v4', sku: 'TEST-M-BLU', options: { Size: 'M', Color: 'Blue' }, stock: 8, priceOverride: null, enabled: true },
  ],
};

const renderCard = (product: Product = baseProduct) =>
  render(
    <MemoryRouter>
      <ProductCard product={product} />
    </MemoryRouter>
  );

// ── Tests ─────────────────────────────────────────────────────────────────

describe('ProductCard', () => {
  it('renders the product title', () => {
    renderCard();
    expect(screen.getByText('Test T-Shirt')).toBeInTheDocument();
  });

  it('renders the category badge', () => {
    renderCard();
    expect(screen.getByText('Clothing')).toBeInTheDocument();
  });

  it('renders the product description (truncated or full)', () => {
    renderCard();
    expect(screen.getByText(/great test product/i)).toBeInTheDocument();
  });

  it('links to the correct product detail page', () => {
    renderCard();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/products/prod-test');
  });

  it('shows "From $X" label when variants have different prices', () => {
    renderCard();
    // min price is $25 (base), max is $28 (override on M/Red)
    expect(screen.getByText(/From \$25\.00/)).toBeInTheDocument();
  });

  it('shows fixed price when all enabled variants share the same price', () => {
    const uniformProduct: Product = {
      ...baseProduct,
      variants: baseProduct.variants.map((v) => ({ ...v, priceOverride: null })),
    };
    renderCard(uniformProduct);
    expect(screen.getByText('$25.00')).toBeInTheDocument();
  });

  it('shows "Out of Stock" overlay when no enabled variant has stock', () => {
    const oos: Product = {
      ...baseProduct,
      variants: baseProduct.variants.map((v) => ({ ...v, stock: 0 })),
    };
    renderCard(oos);
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('does NOT show "Out of Stock" when at least one variant has stock', () => {
    renderCard();
    expect(screen.queryByText('Out of Stock')).not.toBeInTheDocument();
  });

  it('shows variant type names below the price', () => {
    renderCard();
    expect(screen.getByText(/Size.*Color/i)).toBeInTheDocument();
  });

  it('renders product image with correct alt text', () => {
    renderCard();
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', 'https://example.com/img.jpg');
    expect(img).toHaveAttribute('alt', 'Test T-Shirt');
  });

  it('renders a placeholder icon when no image is provided', () => {
    const noImage: Product = { ...baseProduct, images: [] };
    renderCard(noImage);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders correctly for products with no variants', () => {
    const noVariants: Product = {
      ...baseProduct,
      variantTypes: [],
      variants: [],
    };
    renderCard(noVariants);
    expect(screen.getByText('$25.00')).toBeInTheDocument();
    expect(screen.queryByText('Out of Stock')).not.toBeInTheDocument();
  });
});
