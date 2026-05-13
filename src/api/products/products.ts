import { apiClient } from '../client';
import type { Product, ProductFormData } from '@/types';

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await apiClient.get<Product[]>('/products');
    return data;
  },

  getById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },

  create: async (payload: ProductFormData): Promise<Product> => {
    const { data } = await apiClient.post<Product>('/products', payload);
    return data;
  },

  update: async (id: string, payload: Partial<ProductFormData>): Promise<Product> => {
    const { data } = await apiClient.patch<Product>(`/products/${id}`, payload);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },
};
