import api from '../utils/api';

export interface Department {
  id: number;
  name: string;
  slug: string;
  description: string;
  keyActivities: string[];
  created_at: string;
  updated_at: string;
}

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
    const response = await api.post<Department>('/departments/', departmentData);
    return response.data;
  },

  update: async (id: number, departmentData: Partial<Department>): Promise<Department> => {
    const response = await api.put<Department>(`/departments/${id}/`, departmentData);
    return response.data;
  },

  partialUpdate: async (id: number, departmentData: Partial<Department>): Promise<Department> => {
    const response = await api.patch<Department>(`/departments/${id}/`, departmentData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/departments/${id}/`);
  },
};
