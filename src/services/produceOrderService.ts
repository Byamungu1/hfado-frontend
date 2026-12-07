import api from '../utils/api';

export interface ProduceOrder {
  id: number;
  produce_item_id: number;
  buyer_name: string;
  buyer_email: string;
  buyer_phone: string;
  quantity: number;
  delivery_notes: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export const produceOrderService = {
  getAll: async (): Promise<ProduceOrder[]> => {
    const response = await api.get<ProduceOrder[]>('/produce-orders/');
    return response.data;
  },

  getById: async (id: number): Promise<ProduceOrder> => {
    const response = await api.get<ProduceOrder>(`/produce-orders/${id}/`);
    return response.data;
  },

  create: async (orderData: Partial<ProduceOrder>): Promise<ProduceOrder> => {
    const response = await api.post<ProduceOrder>('/produce-orders/', orderData);
    return response.data;
  },

  update: async (id: number, orderData: Partial<ProduceOrder>): Promise<ProduceOrder> => {
    const response = await api.put<ProduceOrder>(`/produce-orders/${id}/`, orderData);
    return response.data;
  },

  partialUpdate: async (id: number, orderData: Partial<ProduceOrder>): Promise<ProduceOrder> => {
    const response = await api.patch<ProduceOrder>(`/produce-orders/${id}/`, orderData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/produce-orders/${id}/`);
  },
};
