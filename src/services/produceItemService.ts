import api from '../utils/api';

export interface ProduceItem {
  id: number;
  name: string;
  category: string;
  unit: string;
  price: number;
  stock_status: string;
  description: string;
  image_url: string;
  updated_at: string;
}

export const produceItemService = {
  getAll: async (): Promise<ProduceItem[]> => {
    const response = await api.get<ProduceItem[]>('/produce-items/');
    return response.data;
  },

  getById: async (id: number): Promise<ProduceItem> => {
    const response = await api.get<ProduceItem>(`/produce-items/${id}/`);
    return response.data;
  },

  create: async (itemData: Partial<ProduceItem>): Promise<ProduceItem> => {
    const response = await api.post<ProduceItem>('/produce-items/', itemData);
    return response.data;
  },

  update: async (id: number, itemData: Partial<ProduceItem>): Promise<ProduceItem> => {
    const response = await api.put<ProduceItem>(`/produce-items/${id}/`, itemData);
    return response.data;
  },

  partialUpdate: async (id: number, itemData: Partial<ProduceItem>): Promise<ProduceItem> => {
    const response = await api.patch<ProduceItem>(`/produce-items/${id}/`, itemData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/produce-items/${id}/`);
  },
};
