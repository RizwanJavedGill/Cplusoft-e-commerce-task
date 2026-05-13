export type ProductStatus = 'active' | 'inactive';

export interface VariantType {
  id: string;
  name: string;
  values: string[];
}

export interface VariantPermutation {
  id: string;
  sku: string;
  options: Record<string, string>;
  stock: number;
  priceOverride: number | null;
  enabled: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  basePrice: number;
  status: ProductStatus;
  images: string[];
  variantTypes: VariantType[];
  variants: VariantPermutation[];
}

export type ProductFormData = Omit<Product, 'id'>;

export interface CartItem {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface CartItemEnriched {
  cartItem: CartItem;
  product: Product;
  variant: VariantPermutation | null;
  effectivePrice: number;
  totalPrice: number;
}

export const CATEGORIES = [
  'Clothing',
  'Footwear',
  'Electronics',
  'Accessories',
  'Home & Living',
  'Sports',
  'Beauty',
  'Books',
] as const;

export type Category = (typeof CATEGORIES)[number];
