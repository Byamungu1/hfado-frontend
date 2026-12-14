import api from '../utils/api';
import type { ProduceOrder } from '../interface/types';

export const produceOrderService = {
  getAll: async (): Promise<ProduceOrder[]> => {
    const response = await api.get<ProduceOrder[]>('/produce-orders/');
    return response.data;
  },

  getById: async (id: string | null): Promise<ProduceOrder> => {
    const response = await api.get<ProduceOrder>(`/produce-orders/${id}/`);
    return response.data;
  },

  create: async (orderData: Partial<ProduceOrder>): Promise<ProduceOrder> => {
    const response = await api.post<ProduceOrder>('/produce-orders/create/', orderData);
    return response.data;
  },

  update: async (orderData: Partial<ProduceOrder>, id: string): Promise<ProduceOrder> => {
    const response = await api.patch<ProduceOrder>(`/produce-orders/${id}/update/`, orderData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/produce-orders/${id}/delete/`);
  },
};
