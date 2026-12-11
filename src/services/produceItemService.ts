import api from '../utils/api';
import type { ProduceItem } from '../interface/types';

export const produceItemService = {
  getAll: async (): Promise<ProduceItem[]> => {
    const response = await api.get<ProduceItem[]>('/produce-items/');
    return response.data;
  },

  getById: async (id: number): Promise<ProduceItem> => {
    console.log('the to be sent id', id)
    const response = await api.get<ProduceItem>(`produce-items/${id}/`);
    return response.data;
  },

  create: async (itemData: Partial<ProduceItem> | FormData): Promise<ProduceItem> => {
    const isFormData = itemData instanceof FormData;
    const response = await api.post<ProduceItem>('/produce-items/create/', itemData, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
    });
    return response.data;
  },

  update: async (id: number, itemData: Partial<ProduceItem>): Promise<ProduceItem> => {
    const response = await api.put<ProduceItem>(`/produce-items/${id}/update/`, itemData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/produce-items/${id}/delete/`);
  },
};
