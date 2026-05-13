import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { cartApi } from '@api';
import type { CartItem } from '@/types';

interface CartStore {
  items: CartItem[];
  syncWithServer: () => Promise<void>;
  addItem: (productId: string, variantId: string | null, quantity: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      syncWithServer: async () => {
        try {
          const items = await cartApi.getAll();
          set({ items });
        } catch {
          // Fall back to persisted local state silently
        }
      },

      addItem: async (productId, variantId, quantity) => {
        const existing = get().items.find(
          (i) => i.productId === productId && i.variantId === variantId
        );

        if (existing) {
          const newQty = existing.quantity + quantity;
          const prev = get().items;
          // Optimistic update
          set({ items: prev.map((i) => (i.id === existing.id ? { ...i, quantity: newQty } : i)) });
          try {
            await cartApi.update(existing.id, { quantity: newQty });
          } catch {
            set({ items: prev }); // rollback
            throw new Error('Failed to update cart item');
          }
        } else {
          const tempId = `temp_${uuidv4()}`;
          const newItem: CartItem = { id: tempId, productId, variantId, quantity };
          const prev = get().items;
          // Optimistic update
          set({ items: [...prev, newItem] });
          try {
            const created = await cartApi.add({ productId, variantId, quantity });
            set({ items: [...prev, created] });
          } catch {
            set({ items: prev }); // rollback
            throw new Error('Failed to add item to cart');
          }
        }
      },

      removeItem: async (id) => {
        const prev = get().items;
        set({ items: prev.filter((i) => i.id !== id) }); // optimistic
        try {
          await cartApi.remove(id);
        } catch {
          set({ items: prev }); // rollback
          throw new Error('Failed to remove cart item');
        }
      },

      updateQuantity: async (id, quantity) => {
        if (quantity <= 0) return get().removeItem(id);
        const prev = get().items;
        set({ items: prev.map((i) => (i.id === id ? { ...i, quantity } : i)) }); // optimistic
        try {
          await cartApi.update(id, { quantity });
        } catch {
          set({ items: prev }); // rollback
          throw new Error('Failed to update quantity');
        }
      },

      clearCart: async () => {
        const prev = get().items;
        set({ items: [] }); // optimistic
        try {
          await cartApi.clear(prev);
        } catch {
          set({ items: prev }); // rollback
          throw new Error('Failed to clear cart');
        }
      },

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'shopmini-cart' }
  )
);
