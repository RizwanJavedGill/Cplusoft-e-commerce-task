import { useEffect, useMemo, useState } from 'react';
import { useCartStore, toast } from '@store';
import { useProducts } from '@hooks';
import { getEffectivePrice } from '@utils';
import type { CartItemEnriched } from '@/types';

export const useCartPage = () => {
  const { items, removeItem, updateQuantity, clearCart, syncWithServer } = useCartStore();
  const { data: products, isLoading } = useProducts();
  const [clearing, setClearing] = useState(false);

  useEffect(() => { syncWithServer(); }, [syncWithServer]);

  const enriched = useMemo<CartItemEnriched[]>(() => {
    if (!products) return [];
    return items.flatMap((cartItem) => {
      const product = products.find((p) => p.id === cartItem.productId);
      if (!product) return [];
      const variant = product.variants.find((v) => v.id === cartItem.variantId) ?? null;
      const effectivePrice = getEffectivePrice(product.basePrice, variant);
      return [{ cartItem, product, variant, effectivePrice, totalPrice: effectivePrice * cartItem.quantity }];
    });
  }, [items, products]);

  const subtotal = enriched.reduce((s, e) => s + e.totalPrice, 0);
  const totalQty  = items.reduce((s, i) => s + i.quantity, 0);

  const handleRemove = async (id: string, title: string) => {
    try {
      await removeItem(id);
    } catch {
      toast.error(`Failed to remove "${title}" — cart restored.`);
    }
  };

  const handleUpdateQty = async (id: string, qty: number, maxStock: number, title: string) => {
    if (qty > maxStock) return;
    try {
      await updateQuantity(id, qty);
    } catch {
      toast.error(`Failed to update quantity for "${title}" — cart restored.`);
    }
  };

  const handleClear = async () => {
    if (!confirm('Clear the entire cart?')) return;
    setClearing(true);
    try {
      await clearCart();
      toast.success('Cart cleared.');
    } catch {
      toast.error('Failed to clear cart — cart restored.');
    } finally {
      setClearing(false);
    }
  };

  return { enriched, subtotal, totalQty, isLoading, clearing, handleRemove, handleUpdateQty, handleClear };
};
