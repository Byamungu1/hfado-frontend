import api from '../utils/api';

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  first_name: string;
  last_name: string;
}

export const userService = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/users/');
    return response.data;
  },

  getById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}/`);
    return response.data;
  },

  create: async (userData: Partial<User>): Promise<User> => {
    const response = await api.post<User>('/users/', userData);
    return response.data;
  },

  update: async (id: number, userData: Partial<User>): Promise<User> => {
    const response = await api.put<User>(`/users/${id}/`, userData);
    return response.data;
  },

  partialUpdate: async (id: number, userData: Partial<User>): Promise<User> => {
    const response = await api.patch<User>(`/users/${id}/`, userData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}/`);
  },
};
