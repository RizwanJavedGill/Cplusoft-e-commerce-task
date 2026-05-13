import { describe, it, expect, vi, beforeEach } from 'vitest';

// ── Mock dependencies BEFORE importing the store ──────────────────────────

vi.mock('@api', () => ({
  cartApi: {
    getAll: vi.fn().mockResolvedValue([]),
    add: vi.fn().mockImplementation(({ productId, variantId, quantity }) =>
      Promise.resolve({ id: 'server-id', productId, variantId, quantity })
    ),
    update: vi.fn().mockImplementation((id, patch) =>
      Promise.resolve({ id, ...patch })
    ),
    remove: vi.fn().mockResolvedValue(undefined),
    clear: vi.fn().mockResolvedValue(undefined),
  },
}));

// stable uuid mock
vi.mock('uuid', () => ({ v4: () => 'test-uuid' }));

import { useCartStore } from '@store';
import { cartApi } from '@api';

// ── Helpers ───────────────────────────────────────────────────────────────

const resetStore = () => useCartStore.setState({ items: [] });

// ── Tests ─────────────────────────────────────────────────────────────────

describe('cartStore', () => {
  beforeEach(() => {
    resetStore();
    vi.clearAllMocks();
    // re-apply default mock implementations after clearAllMocks
    vi.mocked(cartApi.add).mockImplementation(({ productId, variantId, quantity }) =>
      Promise.resolve({ id: 'server-id', productId: productId as string, variantId: variantId ?? null, quantity: quantity as number })
    );
    vi.mocked(cartApi.update).mockImplementation((id, patch) =>
      Promise.resolve({ id, productId: 'p1', variantId: 'v1', quantity: 1, ...patch } as import('@/types').CartItem)
    );
    vi.mocked(cartApi.remove).mockResolvedValue(undefined);
    vi.mocked(cartApi.clear).mockResolvedValue(undefined);
  });

  // ── addItem ─────────────────────────────────────────────────────────────

  describe('addItem', () => {
    it('adds a new item optimistically then replaces temp id with server id', async () => {
      await useCartStore.getState().addItem('prod_1', 'var_1', 2);

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0]).toMatchObject({
        id: 'server-id',
        productId: 'prod_1',
        variantId: 'var_1',
        quantity: 2,
      });
    });

    it('increments quantity when the same product+variant already exists in cart', async () => {
      useCartStore.setState({
        items: [{ id: 'existing', productId: 'prod_1', variantId: 'var_1', quantity: 3 }],
      });

      await useCartStore.getState().addItem('prod_1', 'var_1', 2);

      const { items } = useCartStore.getState();
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(5); // 3 + 2
      expect(vi.mocked(cartApi.update)).toHaveBeenCalledWith('existing', { quantity: 5 });
    });

    it('rolls back optimistic update when API throws', async () => {
      vi.mocked(cartApi.add).mockRejectedValueOnce(new Error('Network error'));

      await expect(
        useCartStore.getState().addItem('prod_1', 'var_1', 1)
      ).rejects.toThrow('Failed to add item to cart');

      // Store must be back to empty (rollback)
      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it('rolls back quantity increment when update API throws', async () => {
      useCartStore.setState({
        items: [{ id: 'existing', productId: 'prod_1', variantId: 'var_1', quantity: 3 }],
      });
      vi.mocked(cartApi.update).mockRejectedValueOnce(new Error('Server error'));

      await expect(
        useCartStore.getState().addItem('prod_1', 'var_1', 2)
      ).rejects.toThrow();

      // Quantity should be restored to 3
      expect(useCartStore.getState().items[0].quantity).toBe(3);
    });
  });

  // ── removeItem ──────────────────────────────────────────────────────────

  describe('removeItem', () => {
    it('removes the item from the store', async () => {
      useCartStore.setState({
        items: [{ id: 'item-1', productId: 'prod_1', variantId: 'var_1', quantity: 1 }],
      });

      await useCartStore.getState().removeItem('item-1');

      expect(useCartStore.getState().items).toHaveLength(0);
      expect(vi.mocked(cartApi.remove)).toHaveBeenCalledWith('item-1');
    });

    it('rolls back removal when API throws', async () => {
      useCartStore.setState({
        items: [{ id: 'item-1', productId: 'prod_1', variantId: 'var_1', quantity: 1 }],
      });
      vi.mocked(cartApi.remove).mockRejectedValueOnce(new Error('Server error'));

      await expect(useCartStore.getState().removeItem('item-1')).rejects.toThrow();

      // Item should be restored
      expect(useCartStore.getState().items).toHaveLength(1);
    });
  });

  // ── updateQuantity ──────────────────────────────────────────────────────

  describe('updateQuantity', () => {
    it('updates quantity of an existing item', async () => {
      useCartStore.setState({
        items: [{ id: 'item-1', productId: 'prod_1', variantId: 'var_1', quantity: 1 }],
      });

      await useCartStore.getState().updateQuantity('item-1', 7);

      expect(useCartStore.getState().items[0].quantity).toBe(7);
      expect(vi.mocked(cartApi.update)).toHaveBeenCalledWith('item-1', { quantity: 7 });
    });

    it('removes the item when quantity is set to 0', async () => {
      useCartStore.setState({
        items: [{ id: 'item-1', productId: 'prod_1', variantId: 'var_1', quantity: 2 }],
      });

      await useCartStore.getState().updateQuantity('item-1', 0);

      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it('rolls back on API error', async () => {
      useCartStore.setState({
        items: [{ id: 'item-1', productId: 'prod_1', variantId: 'var_1', quantity: 2 }],
      });
      vi.mocked(cartApi.update).mockRejectedValueOnce(new Error('err'));

      await expect(
        useCartStore.getState().updateQuantity('item-1', 10)
      ).rejects.toThrow();

      expect(useCartStore.getState().items[0].quantity).toBe(2); // restored
    });
  });

  // ── clearCart ───────────────────────────────────────────────────────────

  describe('clearCart', () => {
    it('clears all items', async () => {
      useCartStore.setState({
        items: [
          { id: '1', productId: 'p1', variantId: 'v1', quantity: 1 },
          { id: '2', productId: 'p2', variantId: 'v2', quantity: 3 },
        ],
      });

      await useCartStore.getState().clearCart();

      expect(useCartStore.getState().items).toHaveLength(0);
      expect(vi.mocked(cartApi.clear)).toHaveBeenCalled();
    });

    it('rolls back on API error', async () => {
      useCartStore.setState({
        items: [{ id: '1', productId: 'p1', variantId: 'v1', quantity: 1 }],
      });
      vi.mocked(cartApi.clear).mockRejectedValueOnce(new Error('err'));

      await expect(useCartStore.getState().clearCart()).rejects.toThrow();

      expect(useCartStore.getState().items).toHaveLength(1); // restored
    });
  });

  // ── totalItems ──────────────────────────────────────────────────────────

  describe('totalItems', () => {
    it('sums quantities across all items', () => {
      useCartStore.setState({
        items: [
          { id: '1', productId: 'p1', variantId: 'v1', quantity: 3 },
          { id: '2', productId: 'p2', variantId: 'v2', quantity: 7 },
        ],
      });
      expect(useCartStore.getState().totalItems()).toBe(10);
    });

    it('returns 0 for an empty cart', () => {
      expect(useCartStore.getState().totalItems()).toBe(0);
    });
  });
});
