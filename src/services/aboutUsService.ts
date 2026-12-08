import api from '../utils/api';
import type { AboutUs } from './types';

export const aboutUsService = {
  getAll: async (): Promise<AboutUs[]> => {
    const response = await api.get<AboutUs[]>('/about-us/');
    console.log('🔄 [aboutUsService] Fetched About Us data:', response.data);
    return response.data;
  },

  getById: async (id: number): Promise<AboutUs> => {
    const response = await api.get<AboutUs>(`/about-us/${id}/`);
    return response.data;
  },

  create: async (aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.post<AboutUs>('/about-us/', aboutUsData);
    return response.data;
  },


  update: async (id: number, aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.put<AboutUs>(`/about-us/${id}/`, aboutUsData);
    return response.data;
  },

  partialUpdate: async (id: number, aboutUsData: Partial<AboutUs>): Promise<AboutUs> => {
    const response = await api.patch<AboutUs>(`/about-us/${id}/`, aboutUsData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/about-us/${id}/`);
  },
};
