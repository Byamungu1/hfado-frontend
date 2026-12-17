import api from '../utils/api';
import type { Department } from '../interface/types';

export const departmentService = {
  getAll: async (): Promise<Department[]> => {
    const response = await api.get<Department[]>('/departments/');
    return response.data;
  },

  getById: async (id: number): Promise<Department> => {
    const response = await api.get<Department>(`/departments/${id}/`);
    return response.data;
  },

  create: async (departmentData: Partial<Department>): Promise<Department> => {
    const response = await api.post<Department>('departments/create/', departmentData);
    return response.data;
  },

  update: async (departmentData: Partial<Department>, id: string): Promise<Department> => {
    const response = await api.patch<Department>(`/departments/${id}/update/`, departmentData);
    return response.data;
  },

  partialUpdate: async (id: number, departmentData: Partial<Department>): Promise<Department> => {
    const response = await api.put<Department>(`/departments/${id}/`, departmentData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/departments/${id}/`);
  },
};
