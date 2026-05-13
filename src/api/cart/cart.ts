import { apiClient } from '../client';
import type { CartItem } from '@/types';

type CartItemPayload = Omit<CartItem, 'id'>;

export const cartApi = {
  getAll: async (): Promise<CartItem[]> => {
    const { data } = await apiClient.get<CartItem[]>('/cart');
    return data;
  },

  add: async (payload: CartItemPayload): Promise<CartItem> => {
    const { data } = await apiClient.post<CartItem>('/cart', payload);
    return data;
  },

  update: async (id: string, payload: Partial<CartItemPayload>): Promise<CartItem> => {
    const { data } = await apiClient.patch<CartItem>(`/cart/${id}`, payload);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await apiClient.delete(`/cart/${id}`);
  },

  clear: async (items: CartItem[]): Promise<void> => {
    await Promise.all(items.map((item) => apiClient.delete(`/cart/${item.id}`)));
  },
};
